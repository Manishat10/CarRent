import {
  CognitoIdentityProviderClient,
  SignUpCommand,
  AdminConfirmSignUpCommand,
  AdminGetUserCommand,
} from "@aws-sdk/client-cognito-identity-provider";

import { MongoClient } from "mongodb";

const USER_POOL_ID = process.env.cup_id;
const CLIENT_ID = process.env.cup_client_id;
const MONGODB_URI = process.env.mongo_uri;
const REGION = process.env.AWS_REGION || "eu-north-1";
const DEBUG_MODE = process.env.DEBUG_MODE || "false";

const cognito = new CognitoIdentityProviderClient({ region: REGION });

// Main Lambda handler
export const handler = async (event) => {
  console.log("Event:", JSON.stringify(event));

  try {
    const { resource: path, httpMethod } = event;

    const routes = {
      "POST /auth/sign-up": handleSignup,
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

//Signup function
async function handleSignup(event) {
  const client = new MongoClient(MONGODB_URI);

  try {
    let { firstName, lastName, email, password } = JSON.parse(event.body);

    firstName = firstName;
    lastName = lastName;
    email = email.toLowerCase();

    if (!firstName.trim() || !lastName.trim() || !email.trim() || !password) {
      return formatResponse(400, { error: "All fields are required." });
    }

    if (/\s/.test(firstName)) {
      return formatResponse(400, {
        error: "Blank spaces are not allowed in firstName.",
      });
    }

    if (/\s/.test(lastName)) {
      return formatResponse(400, {
        error: "Blank spaces are not allowed in lastName.",
      });
    }

    if (/^[A-Za-z]+$/.test(firstName) === false) {
      return formatResponse(400, {
        error: "Only latin letters allowed for firstName and lastName",
      });
    }

    if (/^[A-Za-z]+$/.test(lastName.trim()) === false) {
      return formatResponse(400, {
        error: "Only latin letters allowed for firstName and lastName",
      });
    }

    if (/\s/.test(email)) {
      return formatResponse(400, {
        error: "Blank spaces are not allowed in email.",
      });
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
        error: `Password must include letters, numbers, and special characters @$!%*?#&^_- and be at least 8 characters.`,
      });
    }

    try {
      await client.connect();
    } catch (err) {
      return formatResponse(500, {
        error: "Failed to connect to the database.",
      });
    }

    const db = client.db("userDB");
    const users = db.collection("users");

    const agents = db.collection("supportAgent");
    const admins = db.collection("admin");

    let role = "Client";

    const agent = await agents.findOne({ email });
    if (agent) {
      role = "Support";
    } else {
      const admin = await admins.findOne({ email });
      if (admin) {
        role = "Admin";
      }
    }

    const existingUser = await users.findOne({ email });
    if (existingUser) {
      return formatResponse(409, { error: "User already exists in database." });
    }

    const signupCmd = new SignUpCommand({
      ClientId: CLIENT_ID,
      Username: email,
      Password: password,
      UserAttributes: [
        { Name: "email", Value: email },
        { Name: "given_name", Value: firstName },
        { Name: "family_name", Value: lastName },
      ],
    });

    await cognito.send(signupCmd);

    const confirmCmd = new AdminConfirmSignUpCommand({
      UserPoolId: USER_POOL_ID,
      Username: email,
    });

    await cognito.send(confirmCmd);

    const getUserCmd = new AdminGetUserCommand({
      UserPoolId: USER_POOL_ID,
      Username: email,
    });

    const { UserAttributes } = await cognito.send(getUserCmd);
    const subAttr = UserAttributes.find((attr) => attr.Name === "sub");
    const userId = subAttr ? subAttr.Value : null;

    if (!userId) {
      return formatResponse(500, { error: "Failed to retrieve user ID." });
    }

    await users.insertOne({
      userId,
      firstName,
      lastName,
      email,
      role: role,
      createdAt: new Date(),
    });

    return formatResponse(200, { message: "User successfully created" });
  } catch (err) {
    console.error("Signup error:", err);
    if (err.name === "UsernameExistsException") {
      return formatResponse(409, {
        error: "Email already in use.",
      });
    }
    return formatErrorResponse(400, "Signup failed.", err);
  } finally {
    await client.close();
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
