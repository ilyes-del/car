export interface GPSData {
    latitude: number;
    longitude: number;
    speed: number;
    timestamp: number;
}

export interface Vehicle {
    id: string;
    plateNumber: string;
    status: 'online' | 'offline';
}

export interface Device {
    imei: string;
    simNumber: string;
    connectionMode: '4G' | 'SMS';
}

export interface Command {
    id: string;
    type: 'ENGINE_ON' | 'ENGINE_OFF';
    status: 'PENDING' | 'SENT' | 'EXECUTED' | 'FAILED';
}
