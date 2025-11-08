import { DynamoDBClient, ScanCommand } from "@aws-sdk/client-dynamodb";
import { unmarshall } from "@aws-sdk/util-dynamodb";

const client = new DynamoDBClient({});

export const handler = async (event: any) => {
	console.log("Event:", JSON.stringify(event, null, 2));

	const tableName = process.env.TABLE_NAME;

	if (!tableName) {
		return {
			statusCode: 500,
			headers: {
				"Content-Type": "application/json",
				"Access-Control-Allow-Origin": "*"
			},
			body: JSON.stringify({ error: "TABLE_NAME not configured" })
		};
	}

	try {
		const command = new ScanCommand({
			TableName: tableName
		});

		const response = await client.send(command);
		const items =
			response.Items?.map((item: Record<string, any>) => unmarshall(item)) ||
			[];

		return {
			statusCode: 200,
			headers: {
				"Content-Type": "application/json",
				"Access-Control-Allow-Origin": "*"
			},
			body: JSON.stringify({
				users: items,
				count: items.length
			})
		};
	} catch (error) {
		console.error("Error:", error);
		return {
			statusCode: 500,
			headers: {
				"Content-Type": "application/json",
				"Access-Control-Allow-Origin": "*"
			},
			body: JSON.stringify({ error: "Failed to fetch users" })
		};
	}
};
