import axios from "axios";
import jwt from "jsonwebtoken";
import jwkToPem from "jwk-to-pem";
import { MongoClient } from "mongodb";
import {
  CognitoIdentityProviderClient,
  SignUpCommand,
  InitiateAuthCommand,
} from "@aws-sdk/client-cognito-identity-provider";

const USER_POOL_ID = process.env.cup_id;
const CLIENT_ID = process.env.cup_client_id;
const MONGODB_URI = process.env.mongo_uri;
const REGION = process.env.AWS_REGION || "eu-north-1";
const DEBUG_MODE = process.env.DEBUG_MODE || "false";
const JWKS_URI = `https://cognito-idp.eu-north-1.amazonaws.com/${process.env.cup_id}/.well-known/jwks.json`;

async function getPublicKeys() {
  const response = await axios.get(JWKS_URI);
  return response.data.keys;
}

function getKey(kid, keys) {
  return keys.find((key) => key.kid === kid);
}

async function handleUpdateUserInfo(event) {
  const client = new MongoClient(MONGODB_URI);
  const userId = event.pathParameters.id;
  try {
    const token = event.headers.Authorization?.split(" ")[1];
    if (!token) return formatResponse(401, { error: "Unauthorized" });

    const decodedToken = jwt.decode(token, { complete: true });
    const kid = decodedToken?.header?.kid;
    if (!kid) return formatResponse(401, { error: "Invalid token" });

    const keys = await getPublicKeys();
    const key = getKey(kid, keys);
    if (!key) return formatResponse(401, { error: "Invalid token" });

    const publicKey = jwkToPem(key);
    const verifiedToken = jwt.verify(token, publicKey, {
      algorithms: ["RS256"],
    });

    const db = client.db("userDB");
    const users = db.collection("users");
    const user = await users.findOne(
      { userId },
      { projection: { password: 0 } }
    );
    if (!user) return formatResponse(404, { error: "User not found." });

    try {
      await client.connect();
    } catch (err) {
      return formatResponse(500, {
        error: "Failed to connect to the database.",
      });
    }

    const email = verifiedToken.email || verifiedToken["cognito:username"];
    // Fetch the id from the URL path (e.g., /user/{id}/update-info)

    if (!userId) return formatResponse(400, { error: "User ID is required." });

    let {
      firstName,
      lastName,
      phone,
      country,
      city,
      postalCode,
      street,
      userImageUrl,
    } = JSON.parse(event.body);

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
    if (/\s/.test(postalCode)) {
      return formatResponse(400, {
        error: "Blank spaces are not allowed in email.",
      });
    }

    await users.updateOne(
      { userId },
      {
        $set: {
          firstName,
          lastName,
          phone,
          country,
          city,
          postalCode,
          street,
          userImageUrl,
          updatedAt: new Date(),
        },
      }
    );

    const updatedUser = await users.findOne(
      { userId },
      { projection: { password: 0 } }
    );
    if (!updatedUser) return formatResponse(404, { error: "User not found." });

    const responseBody = {
      user: {
        city: updatedUser.city || "",
        clientId: updatedUser.userId,
        country: updatedUser.country || "",
        email: updatedUser.email,
        firstName: updatedUser.firstName,
        imageUrl: updatedUser.userImageUrl || "",
        lastName: updatedUser.lastName,
        phone: updatedUser.phone || "",
        postalCode: updatedUser.postalCode || "",
        street: updatedUser.street || "",
      },
    };

    return formatResponse(200, responseBody);
  } catch (err) {
    console.error("Update user info error:", err);
    return formatResponse(500, { error: "Internal Server Error" });
  } finally {
    await client.close();
  }
}

//handler

export const handler = async (event) => {
  console.log("Event:", JSON.stringify(event));

  try {
    const { resource: path, httpMethod } = event;

    const routes = {
      "PUT /users/{id}/personal-info": handleUpdateUserInfo,
    };

    const routeKey = `${httpMethod} ${path}`;

    return routes[routeKey]
      ? await routes[routeKey](event)
      : formatResponse(404, { message: "Route not found." });
  } catch (err) {
    console.error("Handler error:", err);
    return formatErrorResponse(500, "Internal Server Error", err);
  }
};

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
    "Access-Control-Allow-Methods": "OPTIONS,PUT,GET",
    "Content-Type": "application/json",
  };
}
