import type { Constructor } from '../types/utils';

export class Registry {
    private static instance: Registry;
    private readonly services: Map<string, Constructor<any>> = new Map();

    private constructor() {}

    static getInstance() {
        if (!this.instance) {
            this.instance = new Registry();
        }
        return this.instance;
    }

    register<T>(token: string, implementation: Constructor<T>) {
        if (this.services.has(token)) {
            throw new Error(`"${token}" is already registered`);
        }

        this.services.set(token, implementation);
    }

    resolve<T>(token: string): T {
        const impl = this.services.get(token);

        if (!impl) {
            throw new Error(`"${token}" was not found in the registry`);
        }

        const devModeOnly = Reflect.getMetadata('devModeOnly', impl);

        if (devModeOnly && process.env.NODE_ENV !== 'development') {
            throw new Error(
                `"${token}" should not be used outside of development environment`
            );
        }

        const paramTypes: Object[] = Reflect.getMetadata(
            'design:paramtypes',
            impl
        );

        const deps = paramTypes.map((_, index) => {
            const depToken = Reflect.getMetadata(`inject:${index}`, impl);

            return this.resolve(depToken);
        });

        return new impl(...deps);
    }
}
