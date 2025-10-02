import { Image } from 'expo-image';
import { StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { PriceGraph } from '@/components/price-graph';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import {
  electricityPrices,
  priceLabels,
  carChargeLevel,
  appliances,
  neighborhoodSpots,
  currentUser,
  energySavingsHistory
} from '@/data/mock-data';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors, Spacing, BorderRadius, Shadows } from '@/constants/theme';

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const activeAppliances = appliances.filter(a => a.isActive).length;

  // Calculate today's energy savings
  const todaySavings = energySavingsHistory[0];
  const totalMonthlySavings = energySavingsHistory.reduce((sum, day) => sum + day.kwhSaved, 0);

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#e0f2fe', dark: '#0c4a6e' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText style={[styles.mainTitle, { color: colors.text }]}>EnerGuide</ThemedText>
        <ThemedText style={[styles.subtitle, { color: colors.icon }]}>Smart Energy Assistant</ThemedText>
        <HelloWave />
      </ThemedView>

      {/* Energy Savings Summary */}
      <ThemedView style={[styles.energySummary, { backgroundColor: colors.card, borderColor: colors.border, ...Shadows.medium }]}>
        <ThemedView style={styles.energyHeader}>
          <ThemedText type="subtitle" style={{ color: colors.text }}>Today&apos;s Energy Savings</ThemedText>
          <ThemedView style={[styles.savingsBadge, { backgroundColor: colors.energy + '20' }]}>
            <ThemedText style={[styles.savingsBadgeText, { color: colors.energy }]}>⚡ {todaySavings.kwhSaved} kWh</ThemedText>
          </ThemedView>
        </ThemedView>
        <ThemedText style={[styles.energyValue, { color: colors.energy }]}>
          €{todaySavings.costSaved.toFixed(2)} saved
        </ThemedText>
        <ThemedText style={[styles.energySubtext, { color: colors.icon }]}>
          This month: {totalMonthlySavings.toFixed(1)} kWh saved
        </ThemedText>
      </ThemedView>

      {/* Appliance Overview */}
      <ThemedView style={styles.applianceSection}>
        <ThemedText type="subtitle" style={{ color: colors.text, marginBottom: Spacing.md }}>Appliance Status</ThemedText>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.applianceScroll}>
          {appliances.map((appliance) => (
            <TouchableOpacity key={appliance.id} style={styles.applianceCardTouchable}>
              <ThemedView style={[
                styles.applianceCard,
                {
                  backgroundColor: colors.card,
                  borderColor: appliance.status === 'green' ? colors.energy :
                              appliance.status === 'orange' ? colors.warning : colors.error,
                  borderLeftWidth: 4,
                  ...Shadows.medium
                }
              ]}>
                <ThemedView style={styles.applianceHeader}>
                  <ThemedText style={styles.applianceIcon}>{appliance.icon}</ThemedText>
                  <ThemedView style={[
                    styles.statusIndicator,
                    {
                      backgroundColor: appliance.status === 'green' ? colors.energy :
                                      appliance.status === 'orange' ? colors.warning : colors.error
                    }
                  ]} />
                </ThemedView>
                <ThemedText style={[styles.applianceName, { color: colors.text }]}>{appliance.name}</ThemedText>
                <ThemedText style={[styles.applianceTime, { color: colors.icon }]}>
                  {appliance.isActive ? 'Active' : `Next: ${appliance.optimalTime}`}
                </ThemedText>
                <ThemedText style={[styles.energySaved, { color: colors.energy }]}>
                  {appliance.energySaved} kWh saved
                </ThemedText>
              </ThemedView>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </ThemedView>

      <ThemedView style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border, ...Shadows.medium }]}>
        <ThemedText type="subtitle" style={{ color: colors.text, marginBottom: Spacing.sm }}>Electricity Prices Today</ThemedText>
        <ThemedText style={[styles.description, { color: colors.icon }]}>
          Plan your workday around peak efficiency hours
        </ThemedText>
        <PriceGraph data={electricityPrices} labels={priceLabels} />
      </ThemedView>

      <ThemedView style={styles.statsContainer}>
        <ThemedView style={[styles.statCard, { backgroundColor: colors.card, borderColor: colors.border, ...Shadows.medium }]}>
          <ThemedView style={[styles.statIcon, { backgroundColor: colors.energy + '20' }]}>
            <ThemedText style={styles.statIconText}>🚗</ThemedText>
          </ThemedView>
          <ThemedText type="subtitle" style={{ color: colors.text, fontSize: 14 }}>Car Charge</ThemedText>
          <ThemedText style={[styles.statValue, { color: carChargeLevel > 50 ? colors.energy : colors.warning }]}>
            {carChargeLevel}%
          </ThemedText>
          <ThemedText style={[styles.statLabel, { color: colors.icon }]}>Ready for commute</ThemedText>
        </ThemedView>

        <ThemedView style={[styles.statCard, { backgroundColor: colors.card, borderColor: colors.border, ...Shadows.medium }]}>
          <ThemedView style={[styles.statIcon, { backgroundColor: colors.tint + '20' }]}>
            <ThemedText style={styles.statIconText}>⚡</ThemedText>
          </ThemedView>
          <ThemedText type="subtitle" style={{ color: colors.text, fontSize: 14 }}>Active Appliances</ThemedText>
          <ThemedText style={[styles.statValue, { color: colors.energy }]}>{activeAppliances}</ThemedText>
          <ThemedText style={[styles.statLabel, { color: colors.icon }]}>Devices charging</ThemedText>
        </ThemedView>

        <ThemedView style={[styles.statCard, { backgroundColor: colors.card, borderColor: colors.border, ...Shadows.medium }]}>
          <ThemedView style={[styles.statIcon, { backgroundColor: colors.success + '20' }]}>
            <ThemedText style={styles.statIconText}>🅿️</ThemedText>
          </ThemedView>
          <ThemedText type="subtitle" style={{ color: colors.text, fontSize: 14 }}>Free Spots</ThemedText>
          <ThemedText style={[styles.statValue, { color: colors.success }]}>{neighborhoodSpots.available}</ThemedText>
          <ThemedText style={[styles.statLabel, { color: colors.icon }]}>Parking available</ThemedText>
        </ThemedView>
      </ThemedView>

      <ThemedView style={[styles.workTip, {
        backgroundColor: colors.energy + '10',
        borderColor: colors.energy,
        ...Shadows.light
      }]}>
        <ThemedText style={[styles.workTipTitle, { color: colors.energy }]}>💡 Smart Scheduling</ThemedText>
        <ThemedText style={[styles.workTipText, { color: colors.text }]}>
          EnerGuide automatically schedules your appliances during optimal hours. Green = optimal timing, Orange = acceptable, Red = high cost.
        </ThemedText>
      </ThemedView>
    </ParallaxScrollView>
  );
}const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  mainTitle: {
    fontSize: 28,
    fontWeight: '700',
    flex: 1,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: Spacing.sm,
    opacity: 0.8,
  },
  section: {
    marginBottom: Spacing.lg,
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
  },
  description: {
    fontSize: 14,
    marginBottom: Spacing.md,
    lineHeight: 20,
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: Spacing.lg,
    gap: Spacing.sm,
  },
  statCard: {
    alignItems: 'center',
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    minWidth: 100,
    flex: 1,
    borderWidth: 1,
    ...Shadows.medium,
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  statIconText: {
    fontSize: 20,
  },
  statValue: {
    fontSize: 32,
    fontWeight: '800',
    marginTop: Spacing.xs,
    letterSpacing: -1,
  },
  statLabel: {
    fontSize: 12,
    marginTop: Spacing.xs,
    textAlign: 'center',
    opacity: 0.7,
  },
  workTip: {
    marginBottom: Spacing.lg,
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderLeftWidth: 4,
  },
  workTipTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: Spacing.sm,
    letterSpacing: -0.3,
  },
  workTipText: {
    fontSize: 15,
    lineHeight: 22,
  },
  energySummary: {
    marginBottom: Spacing.lg,
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
  },
  energyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  savingsBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.md,
  },
  savingsBadgeText: {
    fontSize: 14,
    fontWeight: '600',
  },
  energyValue: {
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.5,
    marginBottom: Spacing.xs,
  },
  energySubtext: {
    fontSize: 14,
    opacity: 0.7,
  },
  applianceSection: {
    marginBottom: Spacing.lg,
  },
  applianceScroll: {
    marginTop: Spacing.sm,
  },
  applianceCardTouchable: {
    marginRight: Spacing.md,
  },
  applianceCard: {
    width: 140,
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    alignItems: 'center',
  },
  applianceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: Spacing.sm,
  },
  applianceIcon: {
    fontSize: 24,
  },
  statusIndicator: {
    width: 8,
    height: 8,
    borderRadius: BorderRadius.full,
  },
  applianceName: {
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: Spacing.xs,
  },
  applianceTime: {
    fontSize: 12,
    textAlign: 'center',
    marginBottom: Spacing.xs,
  },
  energySaved: {
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
