import { SQSClient, SendMessageCommand } from '@aws-sdk/client-sqs';
import type { IQueueGateway } from '../interfaces/gateways/IQueueGateway';

export class SQSGateway implements IQueueGateway {
    private client = new SQSClient();

    async publishMessage(message: Record<string, unknown>): Promise<void> {
        const command = new SendMessageCommand({
            QueueUrl: '',
            MessageBody: JSON.stringify(message),
        });
        await this.client.send(command);
    }
}
