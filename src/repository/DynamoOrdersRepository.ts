import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient, PutCommand } from '@aws-sdk/lib-dynamodb';

import type { Order } from '../entities/Order';
import type { IOrdersRepository } from '../interfaces/repositories/IOrdersRepository';
import type { ILogGateway } from '../interfaces/ILogGateway';
import { Inject } from '../di/Inject';

export class DynamoOrdersRepository implements IOrdersRepository {
    private client: DynamoDBDocumentClient;

    constructor(
        @Inject('LogGateway') private readonly logGateway: ILogGateway
    ) {
        this.client = DynamoDBDocumentClient.from(new DynamoDBClient());
    }

    async create(order: Order): Promise<void> {
        const command = new PutCommand({
            TableName: 'Orders',
            Item: order,
        });

        await this.logGateway.log({
            ...order,
        });

        await this.client.send(command);
    }
}
