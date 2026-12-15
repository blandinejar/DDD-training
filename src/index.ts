export interface User {
    id: string;
    //bookings: Booking[];

}


export interface DockingStation {
    id: string;
    // capacity: number;
    location: { lat: number; lng: number };
    stands: Stand[];
}

// station entière peut être en panne

export interface Stand {
    id: string;
    state: 'maintenance' | 'broken';
    bike: Bike | null;
}

export interface Bike {



}




// réservation unique, pas annulable 2 fois

// BookingSystem générique ? ou ArrivalStandBookingSystem ?
// réservation vélo ≠/= réservation borne ?
export class BookingSystem {

    bookArrivalStand(userId: string, stationId: string): string {
        
        const isStationFull = (stationId: string): boolean => {
            // check if station is full
            return false;
        }
        if (isStationFull(stationId)) {
            throw new Error('Station is full');
        }
        //const bookingDuration = 30;


        // booking duration
        // invalidation if user already has a booking and/or if duration is exceeded

        return 'toto'; // (bookingId)
    }; // todo changer type de retour

    cancelArrivalStandBooking(bookingId: string): void {

    };

}