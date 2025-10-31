import fastify from 'fastify';

import { PlaceOrder } from './useCases/PlaceOrder';

import { SQSGateway } from './gateways/SQSGateway';
import { SESGateway } from './gateways/SESGateway';
import { DynamoOrdersRepository } from './repository/DynamoOrdersRepository';

const app = fastify();

const ordersRepository = new DynamoOrdersRepository();
const queueGateway = new SQSGateway();
const emailGateway = new SESGateway();

app.post('/orders', async (request, reply) => {
    const placeOrder = new PlaceOrder(
        ordersRepository,
        queueGateway,
        emailGateway
    );
    const { orderId } = await placeOrder.execute();

    reply.status(201).send({ orderId });
});

app.listen({ port: 3000 }).then(() => {
    console.log('🔥 Server is running on http://localhost:3000');
});
