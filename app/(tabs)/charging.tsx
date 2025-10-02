import { Image } from 'expo-image';
import { StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useState } from 'react';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { carChargeLevel } from '@/data/mock-data';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors, Spacing, BorderRadius, Shadows } from '@/constants/theme';

export default function ChargingScreen() {
  const [smartChargingEnabled, setSmartChargingEnabled] = useState(false);
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  const getBatteryColor = (level: number) => {
    if (level > 50) return colors.energy;
    if (level > 20) return colors.warning;
    return colors.error;
  };

  const handleScheduleCharging = () => {
    Alert.alert(
      'Charging Scheduled',
      'Your car will start charging at 2:00 AM when electricity prices are lowest.',
      [{ text: 'OK' }]
    );
  };

  const handleChargeNow = () => {
    Alert.alert(
      'Charging Started',
      'Your car is now charging immediately.',
      [{ text: 'OK' }]
    );
  };

  const handleSmartCharging = () => {
    const newState = !smartChargingEnabled;
    setSmartChargingEnabled(newState);
    Alert.alert(
      'Smart Charging ' + (newState ? 'Enabled' : 'Disabled'),
      newState
        ? 'Your car will automatically charge during low-price hours.'
        : 'Smart charging has been disabled.',
      [{ text: 'OK' }]
    );
  };

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#e0f2fe', dark: '#0c4a6e' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }>
      <ThemedView style={styles.container}>
        <ThemedText style={[styles.screenTitle, { color: colors.text }]}>🚗 Car Charging</ThemedText>
        <ThemedText style={[styles.description, { color: colors.icon }]}>
          Keep your vehicle charged and ready for your commute
        </ThemedText>

        <ThemedView style={[styles.chargeContainer, {
          backgroundColor: colors.card,
          borderColor: colors.border,
          ...Shadows.medium
        }]}>
          <ThemedText type="subtitle" style={{ color: colors.text, marginBottom: Spacing.sm }}>Current Charge Level</ThemedText>
          <ThemedView style={styles.batteryContainer}>
            <ThemedView
              style={[
                styles.batteryLevel,
                {
                  width: `${carChargeLevel}%`,
                  backgroundColor: getBatteryColor(carChargeLevel),
                },
              ]}
            />
            <ThemedText style={styles.chargeText}>{carChargeLevel}%</ThemedText>
          </ThemedView>
          <ThemedText style={[styles.chargeStatus, { color: colors.icon }]}>
            {carChargeLevel > 80 ? 'Ready for long drives' : carChargeLevel > 50 ? 'Good for daily commute' : 'Low - charge soon'}
          </ThemedText>
        </ThemedView>

        <ThemedView style={[styles.section, {
          backgroundColor: colors.card,
          borderColor: colors.border,
          ...Shadows.medium
        }]}>
          <ThemedText type="subtitle" style={{ color: colors.text, marginBottom: Spacing.sm }}>⚡ Charging Schedule</ThemedText>
          <ThemedText style={[styles.sectionDesc, { color: colors.icon }]}>
            Optimize charging for work schedules and energy costs
          </ThemedText>
          <TouchableOpacity
            style={[styles.scheduleButton, { backgroundColor: colors.tint, ...Shadows.light }]}
            onPress={handleScheduleCharging}
          >
            <ThemedText style={styles.buttonText}>Schedule for 2:00 AM</ThemedText>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.scheduleButton, { backgroundColor: colors.energy, ...Shadows.light }]}
            onPress={handleChargeNow}
          >
            <ThemedText style={styles.buttonText}>Charge Now</ThemedText>
          </TouchableOpacity>
        </ThemedView>

        <ThemedView style={[styles.section, {
          backgroundColor: colors.card,
          borderColor: colors.border,
          ...Shadows.medium
        }]}>
          <ThemedText type="subtitle" style={{ color: colors.text, marginBottom: Spacing.sm }}>🧠 Smart Charging</ThemedText>
          <ThemedText style={[styles.sectionDesc, { color: colors.icon }]}>
            Automatically charge during low-price hours to save money
          </ThemedText>
          <TouchableOpacity
            style={[
              styles.toggleButton,
              { backgroundColor: smartChargingEnabled ? colors.error : colors.energy, ...Shadows.light }
            ]}
            onPress={handleSmartCharging}
          >
            <ThemedText style={styles.buttonText}>
              {smartChargingEnabled ? 'Disable Smart Charging' : 'Enable Smart Charging'}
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
    padding: Spacing.lg,
  },
  screenTitle: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: Spacing.xs,
    letterSpacing: -0.5,
  },
  description: {
    fontSize: 16,
    marginBottom: Spacing.xl,
    textAlign: 'center',
    opacity: 0.8,
  },
  chargeContainer: {
    alignItems: 'center',
    marginBottom: Spacing.lg,
    padding: Spacing.xl,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
  },
  batteryContainer: {
    width: '80%',
    maxWidth: 250,
    height: 50,
    borderWidth: 2,
    borderColor: '#333',
    borderRadius: BorderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    marginTop: Spacing.md,
    overflow: 'hidden',
  },
  batteryLevel: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    borderRadius: BorderRadius.sm,
  },
  chargeText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
  },
  chargeStatus: {
    fontSize: 14,
    marginTop: Spacing.md,
    textAlign: 'center',
    fontWeight: '500',
  },
  section: {
    marginBottom: Spacing.lg,
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
  },
  sectionDesc: {
    fontSize: 14,
    marginBottom: Spacing.lg,
    textAlign: 'center',
    lineHeight: 20,
  },
  scheduleButton: {
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.sm,
    alignItems: 'center',
    ...Shadows.light,
  },
  toggleButton: {
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    marginTop: Spacing.sm,
    ...Shadows.light,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});