import { Image } from 'expo-image';
import { StyleSheet, TouchableOpacity, FlatList, Alert } from 'react-native';
import { useState } from 'react';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { appliances as initialAppliances } from '@/data/mock-data';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';

export default function AppliancesScreen() {
  const [appliances, setAppliances] = useState(initialAppliances);
  const [smartSchedulingEnabled, setSmartSchedulingEnabled] = useState(false);
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  const handleApplianceControl = (applianceId: number) => {
    setAppliances(prevAppliances => 
      prevAppliances.map(appliance => 
        appliance.id === applianceId 
          ? { ...appliance, isCharging: !appliance.isCharging }
          : appliance
      )
    );
    
    const appliance = appliances.find(a => a.id === applianceId);
    if (appliance) {
      const action = appliance.isCharging ? 'stopped' : 'started';
      Alert.alert(
        'Appliance Control',
        `${appliance.name} charging has been ${action}.`,
        [{ text: 'OK' }]
      );
    }
  };

  const handleSmartScheduling = () => {
    const newState = !smartSchedulingEnabled;
    setSmartSchedulingEnabled(newState);
    Alert.alert(
      'Smart Scheduling ' + (newState ? 'Enabled' : 'Disabled'),
      newState 
        ? 'Your appliances will automatically charge during low-price hours.'
        : 'Smart scheduling has been disabled.',
      [{ text: 'OK' }]
    );
  };

  const renderAppliance = ({ item }: { item: typeof appliances[0] }) => (
    <ThemedView style={[styles.applianceCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <ThemedView style={styles.applianceHeader}>
        <ThemedText type="subtitle" style={{ color: colors.text }}>{item.name}</ThemedText>
        <ThemedView
          style={[
            styles.statusIndicator,
            { backgroundColor: item.isCharging ? colors.energy : colors.icon },
          ]}
        />
      </ThemedView>
      <ThemedText style={[styles.scheduleText, { color: colors.icon }]}>Scheduled: {item.scheduledTime}</ThemedText>
      <TouchableOpacity
        style={[
          styles.controlButton,
          { backgroundColor: item.isCharging ? colors.error : colors.energy },
        ]}
        onPress={() => handleApplianceControl(item.id)}>
        <ThemedText style={styles.buttonText}>
          {item.isCharging ? 'Stop Charging' : 'Start Charging'}
        </ThemedText>
      </TouchableOpacity>
    </ThemedView>
  );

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
        <ThemedText style={[styles.screenTitle, { color: colors.text }]}>🏠 Smart Appliances</ThemedText>
        <ThemedText style={[styles.description, { color: colors.icon }]}>
          Manage your home devices efficiently while working remotely
        </ThemedText>

        <FlatList
          data={appliances}
          renderItem={renderAppliance}
          keyExtractor={(item) => item.id.toString()}
          style={styles.list}
        />

        <ThemedView style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <ThemedText type="subtitle" style={{ color: colors.text }}>🧠 Smart Scheduling</ThemedText>
          <ThemedText style={[styles.sectionDesc, { color: colors.icon }]}>
            Automatically schedule charging during low-price hours to save money
          </ThemedText>
          <TouchableOpacity 
            style={[
              styles.smartButton, 
              { backgroundColor: smartSchedulingEnabled ? colors.error : colors.tint }
            ]}
            onPress={handleSmartScheduling}
          >
            <ThemedText style={styles.buttonText}>
              {smartSchedulingEnabled ? 'Disable Smart Scheduling' : 'Enable Smart Scheduling'}
            </ThemedText>
          </TouchableOpacity>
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
  applianceCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
  },
  applianceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  statusIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  scheduleText: {
    fontSize: 14,
    marginBottom: 12,
  },
  controlButton: {
    padding: 8,
    borderRadius: 4,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  list: {
    marginTop: 16,
  },
  section: {
    marginTop: 24,
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
  },
  sectionDesc: {
    fontSize: 14,
    marginBottom: 16,
    textAlign: 'center',
  },
  smartButton: {
    backgroundColor: '#2196F3',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});