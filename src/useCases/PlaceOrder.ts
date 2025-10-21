import { Order } from '../entities/Order';
import { DynamoOrdersRepository } from '../repository/DynamoOrdersRepository';
import { SQSGateway } from '../gateways/SQSGateway';
import { SESGateway } from '../gateways/SESGateway';

export class PlaceOrder {
    async execute() {
        const customerEmail = 'matheusantoniof@gmail.com';
        const amount = Math.ceil(Math.random() * 1000);

        const order = new Order(customerEmail, amount);

        const dynamoOrdersRepository = new DynamoOrdersRepository();
        const sqsGateway = new SQSGateway();
        const sesGateway = new SESGateway();

        await dynamoOrdersRepository.create(order);
        await sqsGateway.publishMessage({ orderId: order.id });
        await sesGateway.sendEmail({
            from: 'JStore <noreply@matheus.dev.cloud@gmail.com>',
            to: [customerEmail],
            subject: `Pedido #${order.id} confirmado!`,
            html: `<h1>Obrigado pelo seu pedido!</h1>`,
        });

        return {
            orderId: order.id,
        };
    }
}
