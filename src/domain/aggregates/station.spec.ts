import { describe, expect, it } from "vitest";
import { Station } from "./station.ts";

describe("Station", () => {
  describe("reserverPlace", () => {
    // - GIVEN l'utisateur a un vélo de réservé
    // - WHEN il tente de réserver une place
    // - THEN la réservation réussit
    //   AND il y a une place de moins disponible pour une réservation

    // - GIVEN l'utisateur n'a pas de vélo de réservé
    // - WHEN il tente de réserver une place
    // - THEN la réservation échoue

    // - GIVEN capacité de la station = 0
    // - WHEN on tente de réserver une place
    // - THEN la réservation échoue

    // - GIVEN capacité de la station > 0
    // - WHEN on tente de réserver une place
    // - THEN la station est disponible pour une réservation
    it("should allow reservation when capacity is positive", () => {
      const station = new Station({ capacity: 1 });
      expect(station.isAvailable()).toBe(true);
    });

    // - GIVEN capacité de la station = 0
    // - WHEN on tente de créer une station
    // - THEN une erreur est levée
    it("should throw an error when capacity is zero", () => {
      expect(() => new Station({ capacity: 0 })).toThrow();
    });

    // - GIVEN capacité de la station = 1
    // - WHEN on tente de réserver une place
    // - THEN la réservation réussit
    //   AND la station n'est plus disponible pour une réservation
    it("should make the station unavailable after a successful reservation", () => {
      const station = new Station({ capacity: 1 });
      station.reserverPlace();
      expect(station.isAvailable()).toBe(false);
    });

    // - GIVEN capacité de la station > 1
    // - WHEN on tente de réserver une place
    // - THEN la réservation réussit
    //   AND la station est encore disponible pour une réservation
    it("should keep the station available after a successful reservation if there are still places available", () => {
      const station = new Station({ capacity: 2 });
      station.reserverPlace();
      expect(station.isAvailable()).toBe(true);
    });

    // - GIVEN capacité de la station = 1
    //   AND je dépose un vélo à la station
    // - WHEN je tente de réserver une place
    // - THEN la réservation échoue
    it("should throw an error when trying to reserve a place with no available spots", () => {
      const station = new Station({ capacity: 1 });
      station.deposerVelo();
      expect(() => station.reserverPlace()).toThrow();
    });

    // - GIVEN j'ai une réservation de place à la station A
    // - WHEN je tente de déposer un vélo à la station B
    // - THEN la restitution échoue
    // it("should throw an error when trying to deposit a bike at a different station than the one where the reservation was made", () => {
    //   const stationA = new Station({ capacity: 1 });
    //   const stationB = new Station({ capacity: 1 });
    //   stationA.reserverPlace();
    //   expect(() => stationB.deposerVelo()).toThrow();
    // });
  });
});
