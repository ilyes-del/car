import { vehicleService } from '@/services/VehicleService';
import { Power, PowerOff, ShieldCheck } from 'lucide-react-native';
import React, { useState } from 'react';
import { Alert, StyleSheet, TouchableOpacity, View } from 'react-native';
import { ThemedText } from './themed-text';

export const EngineControl: React.FC = () => {
    const [loading, setLoading] = useState(false);

    const handleEngineCommand = async (type: 'ENGINE_ON' | 'ENGINE_OFF') => {
        setLoading(true);
        try {
            const response = await vehicleService.sendCommand(type);
            Alert.alert(response.status, response.message);
        } catch (error) {
            Alert.alert('Error', 'Failed to send command');
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            <ThemedText type="subtitle" style={styles.title}>Engine Control</ThemedText>
            <View style={styles.buttonRow}>
                <TouchableOpacity
                    style={[styles.button, styles.startBtn]}
                    onPress={() => handleEngineCommand('ENGINE_ON')}
                    disabled={loading}
                >
                    <Power color="#fff" size={24} />
                    <ThemedText style={styles.buttonText}>Start Engine</ThemedText>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.button, styles.stopBtn]}
                    onPress={() => handleEngineCommand('ENGINE_OFF')}
                    disabled={loading}
                >
                    <PowerOff color="#fff" size={24} />
                    <ThemedText style={styles.buttonText}>Stop Engine</ThemedText>
                </TouchableOpacity>
            </View>
            <View style={styles.safetyInfo}>
                <ShieldCheck color="#4CAF50" size={16} />
                <ThemedText style={styles.safetyText}>Safety Check Active: Speed {'>'} 20km/h will delay cut</ThemedText>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 16,
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderRadius: 16,
        marginVertical: 8,
    },
    title: {
        marginBottom: 12,
    },
    buttonRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 12,
    },
    button: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 12,
        borderRadius: 12,
        gap: 8,
    },
    startBtn: {
        backgroundColor: '#4CAF50',
    },
    stopBtn: {
        backgroundColor: '#F44336',
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    safetyInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 12,
        gap: 6,
    },
    safetyText: {
        fontSize: 12,
        opacity: 0.7,
    },
});
