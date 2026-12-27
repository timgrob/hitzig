export interface Booking {
    id: string;
    checkIn: Date;
    checkOut: Date;
    room: {
        id: string,
        name: string,
        color?: string | null,
    };
    user: {
        firstName?: string | null;
    };
};


export interface BookingSerialized {
    id: string;
    checkIn: string;
    checkOut: string;
    room: {
        id: string,
        name: string,
        color?: string | null,
    };
    user: {
        firstName?: string | null;
    };
};
