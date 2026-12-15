import { beforeEach, describe, expect, it, vi } from "vitest";
import { Station } from "../../domain/aggregates/station.ts";
import type { StationRepository } from "../../domain/repositories/station.repository.ts";
import { ReserverPlaceUseCase } from "./reserver-place.usecase.ts";

describe("ReserverPlaceUseCase", () => {
    let reserverPlaceUseCase: ReserverPlaceUseCase;
    let stationRepository: StationRepository;

    beforeEach(() => {
        const mockStationRepository: StationRepository = {
            findById: vi.fn(),
            save: vi.fn(),
        };

        stationRepository = mockStationRepository;

        reserverPlaceUseCase = new ReserverPlaceUseCase(stationRepository);
    })

    it("should reserve a place in the station", () => {
        const stationId = "station-id";
        const station = new Station({ capacity: 10 });
        vi.mocked(stationRepository.findById).mockReturnValue(station);
        
        reserverPlaceUseCase.execute({stationId});

        expect(stationRepository.findById).toHaveBeenCalledWith(stationId);
        expect(stationRepository.save).toHaveBeenCalledWith(expect.objectContaining({
            ...station,
        }));
    })


    it("should reserve a place in the station", () => {
        const stationId = "station-id";
        vi.mocked(stationRepository.findById).mockThrow(new Error(`Station with id ${stationId} not found`));
        
        try {
            reserverPlaceUseCase.execute({stationId});
        } catch (error) {
            expect(error).toBeInstanceOf(Error);
            if (error instanceof Error) {
                expect(error.message).toBe(`Station with id ${stationId} not found`);
            }
        }

    })
})