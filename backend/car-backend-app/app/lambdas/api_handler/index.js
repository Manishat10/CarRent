// Import Cognito & MongoDB clients
import {
  CognitoIdentityProviderClient,
  SignUpCommand, InitiateAuthCommand
} from "@aws-sdk/client-cognito-identity-provider";


import { MongoClient } from "mongodb";


// Environment variables
const CLIENT_ID = process.env.cup_client_id;
const MONGODB_URI = process.env.mongo_uri;
const REGION = process.env.AWS_REGION || "eu-north-1";
const DEBUG_MODE = process.env.DEBUG_MODE || "false";


// Initialize AWS Cognito client
const cognito = new CognitoIdentityProviderClient({ region: REGION });


// Main Lambda handler
export const handler = async (event) => {
  console.log("Event:", JSON.stringify(event));


  try {
    const { resource: path, httpMethod } = event;


    const routes = {
      "POST /register": handleSignup,
      "POST /login": handleLogin,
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


// Signup logic
async function handleSignup(event) {
  const client = new MongoClient(MONGODB_URI);


  try {
    const { firstName, lastName, email, password } = JSON.parse(event.body);


    // Input validation
    if (!firstName || !lastName || !email || !password) {
      return formatResponse(400, { error: "All fields are required." });
    }


    if (!/^[\w.%+-]+@[\w.-]+\.[a-zA-Z]{2,}$/.test(email)) {
      return formatResponse(400, { error: "Invalid email format." });
    }


    if (!/^(?=.*[A-Za-z])(?=.*\d)(?=.*[$%^*-_])[A-Za-z\d$%^*-_]{8,}$/.test(password)) {
      return formatResponse(400, {
        error: "Password must include letters, numbers, and special characters, and be at least 8 characters.",
      });
    }


    // Step 1: Register user with Cognito
    const signupCmd = new SignUpCommand({
      ClientId: CLIENT_ID,
      Username: email,
      Password: password,
      UserAttributes: [
        { Name: "email", Value: email },
        {Name: "email_verified", Value: "true"},
        { Name: "given_name", Value: firstName },
        { Name: "family_name", Value: lastName },
      ],
      MessageAction: "SUPPRESS", // Suppress the default email verification message
    });


    await cognito.send(signupCmd);


    // Step 2: Store user in MongoDB
    await client.connect();
    const db = client.db("userDB");
    const users = db.collection("users");


    await users.insertOne({
      firstName,
      lastName,
      email,
      role: "Client",
      createdAt: new Date(),
    });


    return formatResponse(200, { message: "User successfully created" });


  } catch (err) {
    console.error("Signup error:", err);
    if (err.name === "UsernameExistsException") {
      return formatResponse(400, {
        error: "Email already in use.",
      });
    }
    return formatErrorResponse(400, "Signup failed.", err);
  } finally {
    await client.close();
  }
}

async function handleLogin(event){
  try{
    const{email,password}=JSON.parse(event.body);

    if(!email|| !password){
      return formatResponse(400,{error:"Email and password are required."});
    }

    const authCmd=new InitiateAuthCommand({
      AuthFlow:"USER_PASSWORD_AUTH",
      ClientId:CLIENT_ID,
      AuthParameters:{
        USERNAME:email,
        PASSWORD:password,
      },
    });

    const cognitoResponse=await cognito.send(authCmd);

    const client=new MongoClient(MONGODB_URI);
    try{
      await client.connect();
      const db=client.db("userDB");
      const users=db.collection("users");

      const user=await users.findOne(
        {email},
        {projection:{_id:0,password:0}}
      );

      if(!user){
        return formatResponse(404,{error:"User not found."});
      }

      const responseBody={
        idToken:cognitoResponse.AuthenticationResult.IdToken,
        role:user.role,
        userId:cognitoResponse.AuthenticationResult.IdToken.payload.sub,
        userImageUrl:user.userImageUrl,
        username:`${user.firstName} ${user.lastName}`,
      };
      
      return formatResponse(200,responseBody);
    }finally{
      await client.close();
    }
  }catch(err){
    console.error("Login error:", err);
    if(err.name==="NotAuthorizedException"){
      return formatResponse(401,{error:"Invalid email or password."});
    }
    return formatErrorResponse(500,"Login failed.",err);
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
    "Access-Control-Allow-Origin": "http://localhost:3000",
    "Access-Control-Allow-Headers": "Content-Type,Authorization",
    "Access-Control-Allow-Methods": "OPTIONS,POST,GET",
    "Content-Type": "application/json",
  };
}



