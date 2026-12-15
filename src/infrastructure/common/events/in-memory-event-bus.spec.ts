import { describe, expect, it, vi } from "vitest";
import { InMemoryEventBus } from "./in-memory-event-bus.ts";

class SomethingHappened {
  value: string;
  constructor(value: string) {
    this.value = value;
  }
}
class OtherThing {}

describe("InMemoryEventBus", () => {
  it("delivers events to subscribers of the matching type", async () => {
    const bus = new InMemoryEventBus();
    const handler = vi.fn();
    const other = vi.fn();
    bus.subscribe(SomethingHappened, handler);
    bus.subscribe(OtherThing, other);

    const event = new SomethingHappened("a");
    await bus.publish(event);

    expect(handler).toHaveBeenCalledWith(event);
    expect(other).not.toHaveBeenCalled();
  });

  it("stops delivering after unsubscribe", async () => {
    const bus = new InMemoryEventBus();
    const handler = vi.fn();
    const unsubscribe = bus.subscribe(SomethingHappened, handler);
    unsubscribe();

    await bus.publish(new SomethingHappened("a"));

    expect(handler).not.toHaveBeenCalled();
  });
});
