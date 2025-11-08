#!/usr/bin/env node
import "source-map-support/register";
import * as cdk from "aws-cdk-lib";
import { DataStack } from "../lib/data-stack";
import { LambdaStack } from "../lib/lambda-stack";
import { ApiStack } from "../lib/api-stack";

const app = new cdk.App();

// Create the Data Stack (DynamoDB)
const dataStack = new DataStack(app, "DataStack", {
	description: "DynamoDB Users Table"
});

// Create the Lambda Stack (depends on Data Stack)
const lambdaStack = new LambdaStack(app, "LambdaStack", {
	usersTable: dataStack.usersTable,
	description: "Lambda function to get users"
});

// Create the API Stack (depends on Lambda Stack)
const apiStack = new ApiStack(app, "ApiStack", {
	getUsersFunction: lambdaStack.getUsersFunction,
	description: "API Gateway for users endpoint"
});

// Define dependencies
lambdaStack.addDependency(dataStack);
apiStack.addDependency(lambdaStack);
