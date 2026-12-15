import type { Station } from "../aggregates/station.ts";

export interface StationRepository {
    findById(stationId: string): Station | null;
    save(station: Station): void;
}