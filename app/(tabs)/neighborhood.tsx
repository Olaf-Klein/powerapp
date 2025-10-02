import { Image } from 'expo-image';
import { StyleSheet, TouchableOpacity, FlatList, Alert } from 'react-native';
import { useState } from 'react';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { neighborhoodSpots, neighbors } from '@/data/mock-data';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';

export default function NeighborhoodScreen() {
  const [powerSharingEnabled, setPowerSharingEnabled] = useState(false);
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  const handleRequestPower = (neighbor: typeof neighbors[0]) => {
    Alert.alert(
      'Power Request Sent',
      `Request sent to ${neighbor.name} for ${neighbor.availablePower} kW.`,
      [{ text: 'OK' }]
    );
  };

  const handlePowerSharing = () => {
    const newState = !powerSharingEnabled;
    setPowerSharingEnabled(newState);
    Alert.alert(
      'Power Sharing ' + (newState ? 'Enabled' : 'Disabled'),
      newState 
        ? 'You are now sharing excess power with your neighbors.'
        : 'Power sharing has been disabled.',
      [{ text: 'OK' }]
    );
  };

  const renderNeighbor = ({ item }: { item: typeof neighbors[0] }) => (
    <ThemedView style={[styles.neighborCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <ThemedView style={styles.neighborHeader}>
        <ThemedText type="subtitle" style={{ color: colors.text }}>{item.name}</ThemedText>
        <ThemedView
          style={[
            styles.sharingIndicator,
            { backgroundColor: item.sharing ? colors.energy : colors.icon },
          ]}
        />
      </ThemedView>
      <ThemedText style={[styles.neighborInfo, { color: colors.icon }]}>Available Power: {item.availablePower} kW</ThemedText>
      {item.sharing && (
        <TouchableOpacity style={[styles.requestButton, { backgroundColor: colors.tint }]} onPress={() => handleRequestPower(item)}>
          <ThemedText style={styles.buttonText}>Request Power</ThemedText>
        </TouchableOpacity>
      )}
    </ThemedView>
  );

  const renderChargingSpot = (index: number) => {
    const isAvailable = index < neighborhoodSpots.available;
    return (
      <ThemedView
        key={index}
        style={[
          styles.spot,
          { backgroundColor: isAvailable ? colors.energy : colors.error },
        ]}
      />
    );
  };

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#dbeafe', dark: '#1e3a8a' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }>
      <ThemedView style={styles.container}>
        <ThemedText style={[styles.screenTitle, { color: colors.text }]}>🏘️ Neighborhood Power</ThemedText>
        <ThemedText style={[styles.description, { color: colors.icon }]}>
          Share power with neighbors and access community charging stations
        </ThemedText>

        <ThemedView style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <ThemedText type="subtitle" style={{ color: colors.text }}>🔌 Charging Spots</ThemedText>
          <ThemedText style={[styles.spotStatus, { color: colors.icon }]}>
            {neighborhoodSpots.available} of {neighborhoodSpots.total} spots available
          </ThemedText>
          <ThemedView style={styles.spotsGrid}>
            {Array.from({ length: neighborhoodSpots.total }, (_, i) => renderChargingSpot(i))}
          </ThemedView>
        </ThemedView>

        <ThemedView style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <ThemedText type="subtitle" style={{ color: colors.text }}>⚡ Power Sharing</ThemedText>
          <ThemedText style={[styles.sectionDesc, { color: colors.icon }]}>
            Share excess power with neighbors and earn community credits
          </ThemedText>
          <TouchableOpacity 
            style={[
              styles.shareButton, 
              { backgroundColor: powerSharingEnabled ? colors.error : colors.energy }
            ]}
            onPress={handlePowerSharing}
          >
            <ThemedText style={styles.buttonText}>
              {powerSharingEnabled ? 'Disable Power Sharing' : 'Enable Power Sharing'}
            </ThemedText>
          </TouchableOpacity>
        </ThemedView>

        <ThemedView style={styles.section}>
          <ThemedText type="subtitle" style={{ color: colors.text }}>🤝 Neighbors</ThemedText>
          <FlatList
            data={neighbors}
            renderItem={renderNeighbor}
            keyExtractor={(item) => item.id.toString()}
            style={styles.list}
          />
        </ThemedView>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  screenTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  description: {
    fontSize: 16,
    marginBottom: 24,
    textAlign: 'center',
  },
  section: {
    marginBottom: 24,
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
  },
  neighborCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
  },
  neighborHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  sharingIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  neighborInfo: {
    fontSize: 14,
    marginBottom: 12,
  },
  requestButton: {
    backgroundColor: '#FF9800',
    padding: 8,
    borderRadius: 4,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  spotsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    marginTop: 16,
  },
  spot: {
    width: 40,
    height: 40,
    borderRadius: 20,
    margin: 4,
  },
  spotStatus: {
    fontSize: 14,
    marginBottom: 16,
    textAlign: 'center',
  },
  sectionDesc: {
    fontSize: 14,
    marginBottom: 16,
    textAlign: 'center',
  },
  shareButton: {
    backgroundColor: '#4CAF50',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  list: {
    marginTop: 16,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});