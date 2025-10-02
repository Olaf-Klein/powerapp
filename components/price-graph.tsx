import { BorderRadius, Colors, Shadows } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import React from 'react';
import { Dimensions, StyleSheet } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { ThemedView } from './themed-view';

const screenWidth = Dimensions.get('window').width;

interface PriceGraphProps {
  data: number[];
  labels: string[];
}

export function PriceGraph({ data, labels }: PriceGraphProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  const chartData = {
    labels,
    datasets: [
      {
        data,
        color: (opacity = 1) => `rgba(14, 165, 233, ${opacity})`, // Modern cyan blue
        strokeWidth: 3,
      },
    ],
  };

  const chartConfig = {
    backgroundColor: 'transparent',
    backgroundGradientFrom: colors.card,
    backgroundGradientTo: colors.card,
    decimalPlaces: 2,
    color: (opacity = 1) => colors.text,
    labelColor: (opacity = 1) => colors.icon,
    style: {
      borderRadius: BorderRadius.lg,
    },
    propsForDots: {
      r: '5',
      strokeWidth: '2',
      stroke: colors.tint,
      fill: colors.card,
    },
    propsForBackgroundLines: {
      stroke: colors.border,
      strokeWidth: 1,
      strokeDasharray: '4,4',
    },
  };

  return (
    <ThemedView style={[styles.container, { ...Shadows.light }]}>
      <LineChart
        data={chartData}
        width={screenWidth - 64}
        height={160}
        chartConfig={chartConfig}
        bezier={false}
        style={styles.chart}
        withInnerLines={false}
        withOuterLines={false}
        withDots={true}
        withShadow={false}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginVertical: 12,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
  },
  chart: {
    marginVertical: 8,
    borderRadius: BorderRadius.lg,
    paddingRight: 16,
  },
});