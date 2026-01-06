import { GPSData } from '@/constants/types';
import { Info, MapPin, Navigation } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { ThemedText } from './themed-text';

interface MapComponentProps {
    location: GPSData;
    history?: GPSData[];
}

export const MapComponent: React.FC<MapComponentProps> = ({ location, history }) => {
    return (
        <View style={styles.container}>
            <View style={styles.placeholder}>
                <MapPin color="#4CAF50" size={48} />
                <ThemedText type="subtitle" style={styles.placeholderTitle}>
                    Static Map View
                </ThemedText>
                <ThemedText style={styles.placeholderSubtitle}>
                    Native Map Module Disabled
                </ThemedText>

                <View style={styles.dataGrid}>
                    <View style={styles.dataItem}>
                        <Navigation size={16} color="#2196F3" />
                        <ThemedText style={styles.label}>Lat: {location.latitude.toFixed(6)}</ThemedText>
                    </View>
                    <View style={styles.dataItem}>
                        <Navigation size={16} color="#2196F3" style={{ transform: [{ rotate: '90deg' }] }} />
                        <ThemedText style={styles.label}>Long: {location.longitude.toFixed(6)}</ThemedText>
                    </View>
                    <View style={styles.dataItem}>
                        <Info size={16} color="#FF9800" />
                        <ThemedText style={styles.label}>Speed: {location.speed} km/h</ThemedText>
                    </View>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        height: 300,
        width: '100%',
        borderRadius: 16,
        overflow: 'hidden',
        marginVertical: 16,
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    placeholder: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },
    placeholderTitle: {
        marginTop: 12,
        color: '#fff',
    },
    placeholderSubtitle: {
        fontSize: 12,
        opacity: 0.6,
        marginBottom: 24,
    },
    dataGrid: {
        width: '100%',
        gap: 12,
    },
    dataItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        padding: 10,
        borderRadius: 8,
    },
    label: {
        fontSize: 14,
        fontFamily: 'monospace',
    },
});
