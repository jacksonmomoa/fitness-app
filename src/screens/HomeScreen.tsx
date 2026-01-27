import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function HomeScreen() {
  const navigation = useNavigation();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>FitLife</Text>
        <Text style={styles.subtitle}>Your Personal Fitness Companion</Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>12</Text>
          <Text style={styles.statLabel}>Workouts This Week</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>850</Text>
          <Text style={styles.statLabel}>Minutes Active</Text>
        </View>
      </View>

      <View style={styles.quickActions}>
        <TouchableOpacity
          style={[styles.actionButton, styles.workoutButton]}
          onPress={() => navigation.navigate('Workout')}
        >
          <Text style={styles.actionButtonText}>Start Workout</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.actionButton, styles.progressButton]}
          onPress={() => navigation.navigate('Progress')}
        >
          <Text style={styles.actionButtonText}>View Progress</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent Workouts</Text>
        <View style={styles.workoutItem}>
          <View style={styles.workoutLeft}>
            <Text style={styles.workoutName}>Upper Body Strength</Text>
            <Text style={styles.workoutDate}>Yesterday</Text>
          </View>
          <View style={styles.workoutRight}>
            <Text style={styles.workoutDuration}>45 min</Text>
            <Text style={styles.workoutIntensity}>High</Text>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Today's Goal</Text>
        <View style={styles.goalCard}>
          <Text style={styles.goalText}>Leg Day - Focus on glutes and hamstrings</Text>
        </View>
      </View>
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
    alignItems: 'center',
    backgroundColor: '#1a1a2e',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  subtitle: {
    fontSize: 16,
    color: '#a0a0a0',
    marginTop: 4,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 20,
    marginTop: 20,
  },
  statCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    width: 150,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  statNumber: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1a1a2e',
  },
  statLabel: {
    fontSize: 12,
    color: '#666666',
    marginTop: 4,
  },
  quickActions: {
    flexDirection: 'row',
    padding: 20,
    gap: 12,
  },
  actionButton: {
    flex: 1,
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },
  workoutButton: {
    backgroundColor: '#1a1a2e',
  },
  progressButton: {
    backgroundColor: '#2ecc71',
  },
  actionButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 12,
  },
  workoutItem: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  workoutLeft: {
    flex: 1,
  },
  workoutRight: {
    flexDirection: 'row',
    gap: 16,
  },
  workoutName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a2e',
  },
  workoutDate: {
    fontSize: 12,
    color: '#999999',
    marginTop: 4,
  },
  workoutDuration: {
    fontSize: 14,
    color: '#666666',
    backgroundColor: '#e8f4f8',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  workoutIntensity: {
    fontSize: 12,
    color: '#ffffff',
    backgroundColor: '#e74c3c',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  goalCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#f39c12',
  },
  goalText: {
    fontSize: 15,
    color: '#333333',
    lineHeight: 22,
  },
});
