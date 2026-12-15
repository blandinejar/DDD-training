import { describe, expect, it } from "vitest";
import { Station } from "#domain/station/aggregates/station.ts";
import { InMemoryStationRepository } from "./in-memory-station.repository.ts";

describe("InMemoryStationRepository", () => {
  it("returns null for an unknown station", () => {
    expect(new InMemoryStationRepository().findById("nope")).toBeNull();
  });

  it("returns a saved station", () => {
    const repo = new InMemoryStationRepository();
    const station = new Station({ capacity: 5 });
    repo.save(station);
    expect(repo.findById(station.id)).toBe(station);
  });
});
