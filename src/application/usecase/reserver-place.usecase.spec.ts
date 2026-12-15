import { beforeEach, describe, expect, it, vi } from "vitest";
import { Station } from "../../domain/aggregates/station.ts";
import type { StationRepository } from "../../domain/repositories/station.repository.ts";
import { ReserverPlaceUseCase } from "./reserver-place.usecase.ts";
import type { EventBus } from "../../domain/events/event-bus.ts";
import { UserId } from "../../domain/value-objects/user-id.ts";

describe("ReserverPlaceUseCase", () => {
  let reserverPlaceUseCase: ReserverPlaceUseCase;
  let stationRepository: StationRepository;
  let eventBus: EventBus;

  beforeEach(() => {
    const mockStationRepository: StationRepository = {
      findById: vi.fn(),
      save: vi.fn(),
    };

    stationRepository = mockStationRepository;

    const mockEventBus: EventBus = {
      publish: vi.fn(),
      subscribe: vi.fn(),
    };
    eventBus = mockEventBus;

    reserverPlaceUseCase = new ReserverPlaceUseCase(
      stationRepository,
      eventBus,
    );
  });

  it("should reserve a place in the station", () => {
    const stationId = "station-id";
    const userId = new UserId("user-id");
    const station = new Station({ capacity: 10 });
    vi.mocked(stationRepository.findById).mockReturnValue(station);
    // renvoyer un clone

    reserverPlaceUseCase.execute(stationId, userId);

    expect(stationRepository.findById).toHaveBeenCalledWith(stationId);
    expect(stationRepository.save).toHaveBeenCalledWith(
      expect.objectContaining({
        ...station,
      }),
    );
    expect(eventBus.publish).toHaveBeenCalledWith(
      expect.objectContaining({
        stationId: station.id,
        userId: userId,
      }),
    );
  });

  it("should reserve a place in the station", () => {
    const stationId = "station-id";
    const userId = new UserId("user-id");

    vi.mocked(stationRepository.findById).mockThrow(
      new Error(`Station with id ${stationId} not found`),
    );

    try {
      reserverPlaceUseCase.execute(stationId, userId);
    } catch (error) {
      expect(error).toBeInstanceOf(Error);
      if (error instanceof Error) {
        expect(error.message).toBe(`Station with id ${stationId} not found`);
      }
    }
  });

  it.todo(
    "should throw an error when trying to reserve a place in a station with no available spots",
    () => {},
  );

  it.todo(
    "should throw an error when user already has a reserved place",
    () => {},
  );
});
