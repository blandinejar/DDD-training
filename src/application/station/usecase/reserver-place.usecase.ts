import type { EventBus } from "#domain/common/events/event-bus.ts";
import type { PlaceReserved } from "#domain/station/events/place-reserved.ts";
import type { StationRepository } from "#domain/station/repositories/station.repository.ts";
import type { UserId } from "#domain/common/value-objects/user-id.ts";

export class ReserverPlaceUseCase {
  private readonly stationRepository: StationRepository;
  private readonly eventBus: EventBus;

  constructor(stationRepository: StationRepository, eventBus: EventBus) {
    this.stationRepository = stationRepository;
    this.eventBus = eventBus;
  }

  execute(stationId: string, userId: UserId): void {
    const station = this.stationRepository.findById(stationId);
    if (!station) {
      throw new Error(`Station with id ${stationId} not found`);
    }

    station.reserverPlace();

    this.stationRepository.save(station);

    this.eventBus.publish<PlaceReserved>({
      stationId: station.id,
      userId: userId,
    });
  }
}
