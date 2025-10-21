export class Order {
    public id: string;

    constructor(public readonly email: string, public amount: number) {
        this.id = crypto.randomUUID();
    }
}
