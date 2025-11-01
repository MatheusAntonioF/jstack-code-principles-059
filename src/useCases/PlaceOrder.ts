import { Order } from '../entities/Order';

import type { IOrdersRepository } from '../interfaces/repositories/IOrdersRepository';
import type { IQueueGateway } from '../interfaces/gateways/IQueueGateway';
import type { IEmailGateway } from '../interfaces/gateways/IEmailGateway';
import { Inject } from '../di/Inject';

export class PlaceOrder {
    constructor(
        @Inject('OrdersRepository')
        private readonly ordersRepository: IOrdersRepository,
        @Inject('QueueGateway') private readonly queueGateway: IQueueGateway,
        @Inject('EmailGateway') private readonly emailGateway: IEmailGateway
    ) {}

    async execute() {
        const customerEmail = 'matheusantoniof@gmail.com';
        const amount = Math.ceil(Math.random() * 1000);

        const order = new Order(customerEmail, amount);

        await this.ordersRepository.create(order);
        await this.queueGateway.publishMessage({ orderId: order.id });
        await this.emailGateway.sendEmail({
            from: 'JStore <noreply@example.com>',
            to: [customerEmail],
            subject: `Pedido #${order.id} confirmado!`,
            html: `<h1>Obrigado pelo seu pedido!</h1>`,
        });

        return {
            orderId: order.id,
        };
    }
}
