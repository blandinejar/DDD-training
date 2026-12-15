import { serve } from "@hono/node-server";
import { createApp } from "#infrastructure/common/http/app.ts";
import { InMemoryStationRepository } from "#infrastructure/station/persistence/in-memory-station.repository.ts";
import { InMemoryEventBus } from "#infrastructure/common/events/in-memory-event-bus.ts";
import { Station } from "#domain/station/aggregates/station.ts";
import { ReserverPlaceUseCase } from "#application/station/usecase/reserver-place.usecase.ts";

// adapters
const stationRepository = new InMemoryStationRepository();
const eventBus = new InMemoryEventBus();

// données de démo
const station = new Station({ capacity: 10 });
stationRepository.save(station);
console.log(`Demo station: ${station.id}`);

// use cases
const reserverPlace = new ReserverPlaceUseCase(stationRepository, eventBus);

// http
const app = createApp({ reserverPlace });

const port = Number(process.env.PORT ?? 3000);

serve({ fetch: app.fetch, port }, (info) => {
  console.log(`Server listening on http://localhost:${info.port}`);
});
