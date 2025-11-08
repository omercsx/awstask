import * as cdk from "aws-cdk-lib";
import * as lambda from "aws-cdk-lib/aws-lambda";
import * as dynamodb from "aws-cdk-lib/aws-dynamodb";
import { Construct } from "constructs";
import * as path from "path";

interface LambdaStackProps extends cdk.StackProps {
	usersTable: dynamodb.Table;
}

export class LambdaStack extends cdk.Stack {
	public readonly getUsersFunction: lambda.Function;

	constructor(scope: Construct, id: string, props: LambdaStackProps) {
		super(scope, id, props);

		this.getUsersFunction = new lambda.Function(this, "GetUsersFunction", {
			runtime: lambda.Runtime.NODEJS_20_X,
			handler: "get-users.handler",
			code: lambda.Code.fromAsset(path.join(__dirname, "../lambda")),
			environment: {
				TABLE_NAME: props.usersTable.tableName
			},
			timeout: cdk.Duration.seconds(10)
		});

		props.usersTable.grantReadData(this.getUsersFunction);

		new cdk.CfnOutput(this, "GetUsersFunctionName", {
			value: this.getUsersFunction.functionName,
			description: "Name of the get users Lambda function"
		});
	}
}
