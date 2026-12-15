import { Station } from "../domain/aggregates/station.ts";
import type { StationRepository } from "../domain/repositories/station.repository.ts";

export class InMemoryStationRepository implements StationRepository {
    private readonly stations = new Map<string, Station>();

    constructor() {
        // Station de test, avec un id fixe pour pouvoir l'appeler via l'API
        const station = new Station({ capacity: 10 });
        station.id = "station-1";
        this.save(station);
    }

    findById(stationId: string): Station | null {
        return this.stations.get(stationId) ?? null;
    }

    save(station: Station): void {
        this.stations.set(station.id, station);
    }
}
