import type { Station } from "#domain/station/aggregates/station.ts";
import type { StationRepository } from "#domain/station/repositories/station.repository.ts";

export class InMemoryStationRepository implements StationRepository {
  private readonly stations = new Map<string, Station>();

  findById(stationId: string): Station | null {
    return this.stations.get(stationId) ?? null;
  }

  save(station: Station): void {
    this.stations.set(station.id, station);
  }
}
