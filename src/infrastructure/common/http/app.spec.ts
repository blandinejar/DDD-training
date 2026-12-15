import { expect, test } from "vitest";
import { createApp } from "./app.ts";
import { ReserverPlaceUseCase } from "#application/station/usecase/reserver-place.usecase.ts";
import { InMemoryStationRepository } from "#infrastructure/station/persistence/in-memory-station.repository.ts";
import { InMemoryEventBus } from "#infrastructure/common/events/in-memory-event-bus.ts";
import { Station } from "#domain/station/aggregates/station.ts";

const stationRepository = new InMemoryStationRepository();
const app = createApp({
  reserverPlace: new ReserverPlaceUseCase(
    stationRepository,
    new InMemoryEventBus(),
  ),
});

test("GET /health returns ok", async () => {
  const res = await app.request("/health");

  expect(res.status).toBe(200);
  expect(await res.json()).toEqual({ status: "ok" });
});

test("GET /openapi.json exposes the health route", async () => {
  const res = await app.request("/openapi.json");

  expect(res.status).toBe(200);
  const spec = await res.json();
  expect(spec.paths["/health"]).toBeDefined();
});

test("the openapi spec exposes the station reservation route", async () => {
  const res = await app.request("/openapi.json");

  const spec = await res.json();
  expect(spec.paths["/stations/{stationId}/reservations"].post).toBeDefined();
});

test("POST /stations/:id/reservations reserves a place", async () => {
  const station = new Station({ capacity: 1 });
  stationRepository.save(station);

  const res = await app.request(`/stations/${station.id}/reservations`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId: "user1" }),
  });

  expect(res.status).toBe(201);
});
