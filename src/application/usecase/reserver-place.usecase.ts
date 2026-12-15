import type { PlaceReserved } from "../../domain/events/place-reserved.ts";
import type { StationRepository } from "../../domain/repositories/station.repository.ts";

export class ReserverPlaceUseCase {

    private readonly stationRepository: StationRepository;

    constructor(stationRepository: StationRepository) {
        this.stationRepository = stationRepository;
    }

    execute(placeReserved: PlaceReserved) {
        const station = this.stationRepository.findById(placeReserved.stationId);
        if (!station) {
            throw new Error(`Station with id ${placeReserved.stationId} not found`);
        }

        station.reserverPlace();

        this.stationRepository.save(station);
    }
}