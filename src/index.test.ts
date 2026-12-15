import { expect, test } from 'vitest';
import { BookingSystem } from './index.ts';

test('the test runner works', () => {
  expect(1 + 1).toBe(2);
});


test('the user can book a stand at the station', () => {
  const bookingSystem = new BookingSystem();

  const booking = bookingSystem.bookArrivalStand('user1', 'station1');

  expect(booking).toBe("toto");
},)
// geste de réservation + tout le cycle de vie (annulable, conflit, règles, durée max)
// use case de réservation & use case d'annulation
// annulation -> invariants (on ne met une propriété que si elle sert à un invariant)



// station avec capacité de 0 (nb de bornes)
// dispo : non
// donc je ne peux pas réserver


// invariant: je ne veux pas qu'une station soit sans capacité

// station de 1 - je réserve un emplacement - elle nest plus dispo