import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

type WeeklyData = {
  week: string;
  workouts: number;
  minutes: number;
};

const weeklyData: WeeklyData[] = [
  { week: 'Week 1', workouts: 4, minutes: 180 },
  { week: 'Week 2', workouts: 5, minutes: 225 },
  { week: 'Week 3', workouts: 3, minutes: 150 },
  { week: 'Week 4', workouts: 6, minutes: 270 },
];

export default function ProgressScreen() {
  const navigation = useNavigation();

  const totalWorkouts = weeklyData.reduce((sum, week) => sum + week.workouts, 0);
  const totalMinutes = weeklyData.reduce((sum, week) => sum + week.minutes, 0);
  const avgMinutesPerWorkout = Math.round(totalMinutes / totalWorkouts);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Progress</Text>
        <Text style={styles.headerSubtitle}>Track your fitness journey</Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{totalWorkouts}</Text>
          <Text style={styles.statLabel}>Total Workouts</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{totalMinutes}</Text>
          <Text style={styles.statLabel}>Total Minutes</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{avgMinutesPerWorkout}</Text>
          <Text style={styles.statLabel}>Avg Minutes</Text>
        </View>
      </View>

      <View style={styles.chartPlaceholder}>
        <Text style={styles.chartTitle}>Weekly Activity</Text>
        {weeklyData.map((week, index) => (
          <View key={index} style={styles.barContainer}>
            <View style={styles.barBackground}>
              <View
                style={[
                  styles.bar,
                  { width: `${(week.workouts / 6) * 100}%` }
                ]}
              />
            </View>
            <Text style={styles.barLabel}>{week.week}</Text>
            <Text style={styles.barValue}>{week.workouts} workouts</Text>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Workout History</Text>
        {weeklyData.slice().reverse().map((week, index) => (
          <View key={index} style={styles.historyItem}>
            <View style={styles.historyLeft}>
              <Text style={styles.historyWeek}>{week.week}</Text>
              <Text style={styles.historyStats}>{week.workouts} workouts • {week.minutes} min</Text>
            </View>
            <View style={styles.historyTrend}>
              <Text style={[styles.trendText, week.workouts >= 5 && styles.trendUp]}>
                {week.workouts >= 5 ? '↑' : week.workouts >= 3 ? '→' : '↓'}
              </Text>
            </View>
          </View>
        ))}
      </View>

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backButtonText}>Back</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 24,
    backgroundColor: '#1a1a2e',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#a0a0a0',
    marginTop: 4,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 20,
  },
  statCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    width: 100,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  statNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1a1a2e',
  },
  statLabel: {
    fontSize: 14,
    color: '#666666',
    marginTop: 4,
  },
  chartPlaceholder: {
    padding: 20,
    marginTop: 20,
    backgroundColor: '#ffffff',
    borderRadius: 16,
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 16,
  },
  barContainer: {
    marginBottom: 16,
    alignItems: 'flex-end',
  },
  barBackground: {
    height: 60,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  bar: {
    backgroundColor: '#1a1a2e',
    height: '100%',
    borderTopRightRadius: 8,
    borderTopLeftRadius: 8,
  },
  barLabel: {
    fontSize: 12,
    color: '#666666',
    marginTop: 8,
    alignSelf: 'center',
  },
  barValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1a1a2e',
  },
  section: {
    padding: 20,
    marginTop: 20,
    backgroundColor: '#ffffff',
    borderRadius: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a1a2e',
    marginBottom: 16,
  },
  historyItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  historyLeft: {
    flex: 1,
  },
  historyWeek: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
  },
  historyStats: {
    fontSize: 14,
    color: '#666666',
  },
  historyTrend: {
    padding: 8,
    borderRadius: 20,
  },
  trendText: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  trendUp: {
    color: '#27ae60',
  },
  backButton: {
    backgroundColor: '#ffffff',
    margin: 20,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  backButtonText: {
    color: '#1a1a2e',
    fontSize: 16,
    fontWeight: '600',
  },
});
