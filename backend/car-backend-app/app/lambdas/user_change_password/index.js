import {
  CognitoIdentityProviderClient,
  InitiateAuthCommand,
  ChangePasswordCommand,
} from "@aws-sdk/client-cognito-identity-provider";
import axios from "axios";
import jwt from "jsonwebtoken";
import jwkToPem from "jwk-to-pem";

const REGION = process.env.AWS_REGION || "eu-north-1";
const CLIENT_ID = process.env.cup_client_id;
const USER_POOL_ID = process.env.cup_id;
const DEBUG_MODE = process.env.DEBUG_MODE || "false";
const JWKS_URI = `https://cognito-idp.eu-north-1.amazonaws.com/${process.env.cup_id}/.well-known/jwks.json`;

const cognito = new CognitoIdentityProviderClient({ region: REGION });

async function getPublicKeys() {
  const response = await axios.get(JWKS_URI);
  return response.data.keys;
}

function getKey(kid, keys) {
  return keys.find((key) => key.kid === kid);
}

async function verifyToken(token) {
  const decodedToken = jwt.decode(token, { complete: true });
  const kid = decodedToken?.header?.kid;
  if (!kid) throw new Error("Invalid token: Missing kid");

  const keys = await getPublicKeys();
  const key = getKey(kid, keys);
  if (!key) throw new Error("Invalid token: Unknown kid");

  const publicKey = jwkToPem(key);
  const verified = jwt.verify(token, publicKey, { algorithms: ["RS256"] });
  return verified;
}

async function handleChangePassword(event) {
  try {
    const token = event.headers.Authorization?.split(" ")[1];
    if (!token) return formatResponse(401, { error: "Unauthorized: No token" });

    const verifiedToken = await verifyToken(token);
    const cognitoUsername = verifiedToken["cognito:username"];
    const userSub = verifiedToken.sub;

    const pathUserId = event.pathParameters?.id;
    if (!pathUserId)
      return formatResponse(400, { error: "Missing user ID in path" });
    if (pathUserId !== userSub)
      return formatResponse(403, {
        error: "Forbidden: ID does not match token",
      });

    const body = JSON.parse(event.body || "{}");
    const { currentPassword, newPassword } = body;
    if (!currentPassword || !newPassword) {
      return formatResponse(400, {
        error: "Both current and new passwords are required.",
      });
    }
    if (
      !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?#&^_-])[A-Za-z\d@$!%*?#&^_-]{8,}$/.test(
        newPassword
      )
    ) {
      return formatResponse(400, {
        error: `Password must include letters, numbers, and special characters @$!%*?#&^_- and be at least 8 characters.`,
      });
    }

    // Step 1: Authenticate the user to get access token
    let authResponse;
    try {
      const command = new InitiateAuthCommand({
        AuthFlow: "USER_PASSWORD_AUTH",
        ClientId: CLIENT_ID,
        AuthParameters: {
          USERNAME: cognitoUsername,
          PASSWORD: currentPassword,
        },
      });
      authResponse = await cognito.send(command);
    } catch (err) {
      console.error("Auth failed:", err);
      return formatResponse(401, { error: "Current password is incorrect." });
    }

    const accessToken = authResponse.AuthenticationResult?.AccessToken;
    if (!accessToken) {
      return formatResponse(500, { error: "Unable to retrieve access token." });
    }

    // Step 2: Change the password
    try {
      const changeCommand = new ChangePasswordCommand({
        AccessToken: accessToken,
        PreviousPassword: currentPassword,
        ProposedPassword: newPassword,
      });
      await cognito.send(changeCommand);
      return formatResponse(200, { message: "Password changed successfully." });
    } catch (err) {
      console.error("Change password error:", err);
      return formatErrorResponse(500, "Password change failed", err);
    }
  } catch (err) {
    console.error("Handler error:", err);
    return formatErrorResponse(500, "Internal Server Error", err);
  }
}

export const handler = async (event) => {
  const { resource: path, httpMethod } = event;
  const routes = {
    "PUT /users/{id}/change-password": handleChangePassword,
  };
  const routeKey = `${httpMethod} ${path}`;
  return routes[routeKey]
    ? await routes[routeKey](event)
    : formatResponse(404, { message: "Route not found" });
};

// Helpers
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
