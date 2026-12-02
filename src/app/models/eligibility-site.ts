export interface Address {
    street_number: string;
    street_name: string;
    post_code: string;
    city: string;
}

export interface Coordinates {
    latitude: string;
    longitude: string;
}

export interface EligibilitySite {
    id: number;
    name: string;
    address: Address;
    coordinates: Coordinates;
}

export interface CreateEligibilitySite {
    name: string;
    address: Address;
    coordinates: Coordinates;
}