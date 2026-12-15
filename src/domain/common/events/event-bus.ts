export type EventHandler<E> = (event: E) => void | Promise<void>;

export interface EventBus {
  publish<E extends object>(event: E): Promise<void>;
  subscribe<E extends object>(
    eventType: new (...args: any[]) => E,
    handler: EventHandler<E>,
  ): () => void;
}
