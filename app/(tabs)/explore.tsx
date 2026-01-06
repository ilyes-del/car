import { MapComponent } from '@/components/MapComponent';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { vehicleService } from '@/services/VehicleService';
import { History } from 'lucide-react-native';
import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

export default function ExploreScreen() {
  const history = vehicleService.getLocationHistory();
  const latestLocation = history[0];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <ThemedView style={styles.header}>
        <ThemedText type="title">Location History</ThemedText>
        <ThemedText style={styles.subtitle}>Past trips and routes</ThemedText>
      </ThemedView>

      <MapComponent location={latestLocation} history={history} />

      <ThemedView style={styles.historyList}>
        <View style={styles.listHeader}>
          <History size={20} color="#808080" />
          <ThemedText type="subtitle">Recent Activity</ThemedText>
        </View>

        {history.map((item, index) => (
          <View key={index} style={styles.historyItem}>
            <View>
              <ThemedText type="defaultSemiBold">
                {new Date(item.timestamp).toLocaleString()}
              </ThemedText>
              <ThemedText style={styles.itemDetail}>
                Lat: {item.latitude.toFixed(4)}, Lng: {item.longitude.toFixed(4)}
              </ThemedText>
            </View>
            <ThemedText style={styles.speedBadge}>{item.speed} km/h</ThemedText>
          </View>
        ))}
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
  historyList: {
    marginTop: 20,
    gap: 12,
  },
  listHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  historyItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
  },
  itemDetail: {
    fontSize: 12,
    opacity: 0.6,
    marginTop: 4,
  },
  speedBadge: {
    backgroundColor: 'rgba(33, 150, 243, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    fontSize: 12,
    color: '#2196F3',
    fontWeight: 'bold',
  },
});
