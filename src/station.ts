export class Station {
    capacity: number;
    availablePlaces: number;

    constructor(options: { capacity: number }) {
        if (options.capacity <= 0) {
            throw new Error('Capacity cannot be negative or zero');
        }
        this.capacity = options.capacity;
        this.availablePlaces = options.capacity;
    }

    isAvailable(): boolean {
        return this.availablePlaces > 0;
    }

    reserverPlace() {
        if (this.availablePlaces > 0) {
            this.availablePlaces--;
        }
    }
    
    annulerReservationPlace() {}
    
    // reserverVelo() {}
    // retirerVelo() {}
    // annulerReservationVelo() {}
}