import * as cdk from "aws-cdk-lib";
import * as dynamodb from "aws-cdk-lib/aws-dynamodb";
import { Construct } from "constructs";

export class DataStack extends cdk.Stack {
	public readonly usersTable: dynamodb.Table;

	constructor(scope: Construct, id: string, props?: cdk.StackProps) {
		super(scope, id, props);

		this.usersTable = new dynamodb.Table(this, "UsersTable", {
			partitionKey: {
				name: "userId",
				type: dynamodb.AttributeType.STRING
			},
			tableName: "Users",
			removalPolicy: cdk.RemovalPolicy.DESTROY,
			billingMode: dynamodb.BillingMode.PAY_PER_REQUEST
		});

		new cdk.CfnOutput(this, "UsersTableName", {
			value: this.usersTable.tableName,
			description: "Name of the Users DynamoDB table"
		});
	}
}
