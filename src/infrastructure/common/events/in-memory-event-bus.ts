import type { EventBus, EventHandler } from "#domain/common/events/event-bus.ts";

type EventType = new (...args: any[]) => object;

export class InMemoryEventBus implements EventBus {
  private readonly handlers = new Map<EventType, Set<EventHandler<any>>>();

  async publish<E extends object>(event: E): Promise<void> {
    const handlers = this.handlers.get(event.constructor as EventType);
    if (!handlers) return;
    await Promise.all([...handlers].map((handler) => handler(event)));
  }

  subscribe<E extends object>(
    eventType: new (...args: any[]) => E,
    handler: EventHandler<E>,
  ): () => void {
    const handlers = this.handlers.get(eventType) ?? new Set();
    handlers.add(handler);
    this.handlers.set(eventType, handlers);
    return () => {
      handlers.delete(handler);
    };
  }
}
