import { SQSClient, SendMessageCommand } from '@aws-sdk/client-sqs';

export class SQSGateway {
    private client = new SQSClient();

    async publishMessage(message: Record<string, unknown>): Promise<void> {
        const command = new SendMessageCommand({
            QueueUrl: '',
            MessageBody: JSON.stringify(message),
        });
        await this.client.send(command);
    }
}
