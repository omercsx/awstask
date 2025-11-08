import * as cdk from "aws-cdk-lib";
import * as apigateway from "aws-cdk-lib/aws-apigateway";
import * as lambda from "aws-cdk-lib/aws-lambda";
import { Construct } from "constructs";

interface ApiStackProps extends cdk.StackProps {
	getUsersFunction: lambda.Function;
}

export class ApiStack extends cdk.Stack {
	constructor(scope: Construct, id: string, props: ApiStackProps) {
		super(scope, id, props);

		// Create API Gateway
		const api = new apigateway.RestApi(this, "UsersApi", {
			restApiName: "Users Service",
			description: "API for managing users",
			defaultCorsPreflightOptions: {
				allowOrigins: apigateway.Cors.ALL_ORIGINS,
				allowMethods: apigateway.Cors.ALL_METHODS
			}
		});

		// Create /users endpoint
		const usersResource = api.root.addResource("users");

		// Connect Lambda to GET /users
		const getUsersIntegration = new apigateway.LambdaIntegration(
			props.getUsersFunction,
			{
				requestTemplates: { "application/json": '{ "statusCode": "200" }' }
			}
		);

		usersResource.addMethod("GET", getUsersIntegration);

		// Output the API URL
		new cdk.CfnOutput(this, "ApiUrl", {
			value: api.url,
			description: "URL of the Users API"
		});

		new cdk.CfnOutput(this, "UsersEndpoint", {
			value: `${api.url}users`,
			description: "GET /users endpoint"
		});
	}
}
