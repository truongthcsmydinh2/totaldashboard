export interface Service {
    id: string;
    name: string;
    url: string;
    description: string;
    icon: string;
    createdAt: string;
}

export interface ServicesData {
    services: Service[];
}
