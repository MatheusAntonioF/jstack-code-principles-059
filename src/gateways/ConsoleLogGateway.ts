import type { ILogGateway } from '../interfaces/ILogGateway';

export class ConsoleLogGateway implements ILogGateway {
    async log(logMessage: Record<string, unknown>): Promise<void> {
        console.log(`Log Service:`);
        console.log(JSON.stringify(logMessage, null, 2));
    }
}
