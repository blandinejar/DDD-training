import type { EventBus, EventHandler } from "../domain/events/event-bus.ts";

type EventType<E> = new (...args: any[]) => E;

export class InMemoryEventBus implements EventBus {
    private readonly handlers = new Map<EventType<any>, Set<EventHandler<any>>>();

    subscribe<E extends object>(eventType: EventType<E>, handler: EventHandler<E>): () => void {
        const handlers = this.handlers.get(eventType) ?? new Set();
        handlers.add(handler);
        this.handlers.set(eventType, handlers);

        return () => {
            handlers.delete(handler);
        };
    }

    async publish<E extends object>(event: E): Promise<void> {
        const handlers = this.handlers.get(event.constructor as EventType<E>);
        if (!handlers) {
            return;
        }

        for (const handler of [...handlers]) {
            await handler(event);
        }
    }
}