import { Command, Device, GPSData, Vehicle } from '@/constants/types';

class VehicleService {
    private currentGPS: GPSData = {
        latitude: 37.78825,
        longitude: -122.4324,
        speed: 15, // km/h
        timestamp: Date.now(),
    };

    private vehicle: Vehicle = {
        id: 'V123',
        plateNumber: 'ABC-1234',
        status: 'online',
    };

    private device: Device = {
        imei: '861234567890123',
        simNumber: '+1234567890',
        connectionMode: '4G',
    };

    getLiveLocation(): GPSData {
        // Simulate slight movement
        this.currentGPS.latitude += (Math.random() - 0.5) * 0.001;
        this.currentGPS.longitude += (Math.random() - 0.5) * 0.001;
        this.currentGPS.timestamp = Date.now();
        return { ...this.currentGPS };
    }

    getVehicleInfo(): Vehicle {
        return { ...this.vehicle };
    }

    getDeviceInfo(): Device {
        return { ...this.device };
    }

    async sendCommand(type: Command['type']): Promise<{ status: string; message: string }> {
        console.log(`Sending command: ${type}`);

        if (type === 'ENGINE_OFF') {
            const speed = this.currentGPS.speed;
            if (speed > 20) {
                return {
                    status: 'DELAYED',
                    message: `Speed is ${speed} km/h. Engine cut delayed for safety.`
                };
            } else {
                return {
                    status: 'EXECUTED',
                    message: 'Relay activated. Engine stopped.'
                };
            }
        }

        return { status: 'EXECUTED', message: 'Command sent successfully.' };
    }

    getLocationHistory(): GPSData[] {
        return [
            { latitude: 37.78825, longitude: -122.4324, speed: 10, timestamp: Date.now() - 3600000 },
            { latitude: 37.78925, longitude: -122.4334, speed: 25, timestamp: Date.now() - 7200000 },
            { latitude: 37.79025, longitude: -122.4344, speed: 5, timestamp: Date.now() - 10800000 },
        ];
    }
}

export const vehicleService = new VehicleService();
