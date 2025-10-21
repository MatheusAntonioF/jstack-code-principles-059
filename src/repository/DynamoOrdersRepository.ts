import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient, PutCommand } from '@aws-sdk/lib-dynamodb';

import type { Order } from '../entities/Order';

export class DynamoOrdersRepository {
    private client: DynamoDBDocumentClient;

    constructor() {
        this.client = DynamoDBDocumentClient.from(new DynamoDBClient());
    }

    async create(order: Order): Promise<void> {
        const command = new PutCommand({
            TableName: 'Orders',
            Item: order,
        });

        await this.client.send(command);
    }
}
