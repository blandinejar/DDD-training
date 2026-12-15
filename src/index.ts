import { serve } from "@hono/node-server";
import { createApp } from "./infrastructure/http/app.ts";
import { InMemoryEventBus } from "./infrastructure/events/in-memory-event-bus.ts";
import { InMemoryStationRepository } from "./infrastructure/persistence/in-memory-station.repository.ts";
import { ReserverPlaceUseCase } from "./application/usecase/reserver-place.usecase.ts";
import { Station } from "./domain/aggregates/station.ts";

const stationRepository = new InMemoryStationRepository();
const eventBus = new InMemoryEventBus();

const station = new Station({ capacity: 10 });
stationRepository.save(station);
console.log(`Demo station: ${station.id}`);

const app = createApp({
  reserverPlace: new ReserverPlaceUseCase(stationRepository, eventBus),
});

const port = Number(process.env.PORT ?? 3000);
serve({ fetch: app.fetch, port }, (info) => {
  console.log(`Server listening on http://localhost:${info.port}`);
});
