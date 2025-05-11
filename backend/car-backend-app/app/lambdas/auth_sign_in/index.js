import {
  CognitoIdentityProviderClient,
  SignUpCommand,
  InitiateAuthCommand,
} from "@aws-sdk/client-cognito-identity-provider";

import { MongoClient } from "mongodb";

const CLIENT_ID = process.env.cup_client_id;
const MONGODB_URI = process.env.mongo_uri;
const REGION = process.env.AWS_REGION || "eu-north-1";
const DEBUG_MODE = process.env.DEBUG_MODE || "false";

const cognito = new CognitoIdentityProviderClient({ region: REGION });

export const handler = async (event) => {
  console.log("Event:", JSON.stringify(event));

  try {
    const { resource: path, httpMethod } = event;

    const routes = {
      "POST /auth/sign-in": handleLogin,
    };

    const routeKey = `${httpMethod} ${path}`;

    return routes[routeKey]
      ? await routes[routeKey](event)
      : formatResponse(404, { message: "Route not found" });
  } catch (err) {
    console.error("Handler error:", err);
    return formatErrorResponse(500, "Internal Server Error", err);
  }
};

async function handleLogin(event) {
  try {
    let { email, password } = JSON.parse(event.body);
    email = email.toLowerCase();

    if (!email.trim() || !password) {
      return formatResponse(400, { error: "Email and password are required." });
    }

    if (!/^[\w.%+-]+@[\w.-]+\.[a-zA-Z]{2,}$/.test(email)) {
      return formatResponse(400, { error: "Invalid email format." });
    }

    if (
      !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?#&^_-])[A-Za-z\d@$!%*?#&^_-]{8,}$/.test(
        password
      )
    ) {
      return formatResponse(400, {
        error: `Password must include letters, numbers, and special characters "@$!%*?#&^_-" and be at least 8 characters.`,
      });
    }

    const authCmd = new InitiateAuthCommand({
      AuthFlow: "USER_PASSWORD_AUTH",
      ClientId: CLIENT_ID,
      AuthParameters: {
        USERNAME: email,
        PASSWORD: password,
      },
    });

    const cognitoResponse = await cognito.send(authCmd);

    const client = new MongoClient(MONGODB_URI);
    try {
      await client.connect();
      const db = client.db("userDB");
      const users = db.collection("users");

      const user = await users.findOne(
        { email },
        { projection: { password: 0 } }
      );

      if (!user) {
        return formatResponse(404, { error: "User not found." });
      }

      const responseBody = {
        user: {
          idToken: cognitoResponse.AuthenticationResult.IdToken,
          role: user.role,
          userId: user.userId,
          userImageUrl: user.userImageUrl || "https://www.pngmart.com/files/23/Profile-PNG-Photo.png",
          username: `${user.firstName} ${user.lastName}`,
        },
      };

      return formatResponse(200, responseBody);
    } finally {
      await client.close();
    }
  } catch (err) {
    console.error("Login error:", err);
    if (err.name === "NotAuthorizedException") {
      return formatResponse(401, { error: "Invalid email or password." });
    }
    if (err.name === "UserNotFoundException") {
      return formatResponse(404, { error: "User not found." });
    }
    return formatErrorResponse(500, "Login failed.", err);
  }
}

function formatResponse(statusCode, body) {
  return {
    statusCode,
    headers: corsHeaders(),
    body: JSON.stringify(body),
  };
}

function formatErrorResponse(statusCode, message, err) {
  const error = {
    message,
    ...(DEBUG_MODE === "true" && {
      error: err.message,
      stack: err.stack,
      details: err,
    }),
  };
  return formatResponse(statusCode, error);
}

function corsHeaders() {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type,Authorization",
    "Access-Control-Allow-Methods": "OPTIONS,POST,GET",
    "Content-Type": "application/json",
  };
}
