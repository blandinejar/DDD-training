import type { Station } from "#domain/station/aggregates/station.ts";

export interface StationRepository {
  findById(stationId: string): Station | null;
  save(station: Station): void;
}
