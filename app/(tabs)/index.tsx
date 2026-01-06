import { EngineControl } from '@/components/EngineControl';
import { MapComponent } from '@/components/MapComponent';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Device, GPSData, Vehicle } from '@/constants/types';
import { vehicleService } from '@/services/VehicleService';
import { Car, Cpu, Signal } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

export default function HomeScreen() {
  const [location, setLocation] = useState<GPSData>(vehicleService.getLiveLocation());
  const [vehicle, setVehicle] = useState<Vehicle>(vehicleService.getVehicleInfo());
  const [device, setDevice] = useState<Device>(vehicleService.getDeviceInfo());

  useEffect(() => {
    const interval = setInterval(() => {
      setLocation(vehicleService.getLiveLocation());
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <ThemedView style={styles.header}>
        <ThemedText type="title">Car Track Dashboard</ThemedText>
        <ThemedText style={styles.subtitle}>Real-time monitoring & control</ThemedText>
      </ThemedView>

      <MapComponent location={location} />

      <View style={styles.statsGrid}>
        <View style={styles.statCard}>
          <Car color="#2196F3" size={20} />
          <ThemedText type="defaultSemiBold">{vehicle.plateNumber}</ThemedText>
          <ThemedText style={styles.statLabel}>Plate Number</ThemedText>
        </View>
        <View style={styles.statCard}>
          <Signal color="#4CAF50" size={20} />
          <ThemedText type="defaultSemiBold">{device.connectionMode}</ThemedText>
          <ThemedText style={styles.statLabel}>Connection</ThemedText>
        </View>
        <View style={styles.statCard}>
          <Cpu color="#FF9800" size={20} />
          <ThemedText type="defaultSemiBold">{location.speed} km/h</ThemedText>
          <ThemedText style={styles.statLabel}>Current Speed</ThemedText>
        </View>
      </View>

      <EngineControl />

      <ThemedView style={styles.infoSection}>
        <ThemedText type="subtitle">Device Info</ThemedText>
        <ThemedText>IMEI: {device.imei}</ThemedText>
        <ThemedText>SIM: {device.simNumber}</ThemedText>
        <ThemedText>Status: {vehicle.status.toUpperCase()}</ThemedText>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingTop: 60,
  },
  header: {
    marginBottom: 20,
  },
  subtitle: {
    opacity: 0.6,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  statLabel: {
    fontSize: 10,
    opacity: 0.6,
    marginTop: 4,
  },
  infoSection: {
    marginTop: 20,
    padding: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
  },
});
