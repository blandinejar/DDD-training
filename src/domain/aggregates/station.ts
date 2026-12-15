export class Station {
    id: string;
    capacity: number;
    availablePlaces: number;

    constructor(options: { capacity: number }) {
        if (options.capacity <= 0) {
            throw new Error('Capacity cannot be negative or zero');
        }
        this.id = crypto.randomUUID();
        this.capacity = options.capacity;
        this.availablePlaces = options.capacity;
    }

    isAvailable(): boolean {
        return this.availablePlaces > 0;
    }

    deposerVelo() {
        this.availablePlaces--;
    }

    reserverPlace() {
        if (!this.isAvailable()) {
            throw new Error('No available places');
        }
        this.availablePlaces--;
    }
    
    annulerReservationPlace() {}
    
    // reserverVelo() {}
    // retirerVelo() {}
    // annulerReservationVelo() {}
}