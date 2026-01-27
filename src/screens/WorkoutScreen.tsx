import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Modal } from 'react-native';
import { useNavigation } from '@react-navigation/native';

type Exercise = {
  id: string;
  name: string;
  sets: number;
  reps: number;
  weight: number;
  completed: boolean;
};

const defaultExercises: Exercise[] = [
  { id: '1', name: 'Bench Press', sets: 3, reps: 12, weight: 80, completed: false },
  { id: '2', name: 'Squats', sets: 4, reps: 15, weight: 100, completed: false },
  { id: '3', name: 'Deadlift', sets: 5, reps: 5, weight: 120, completed: false },
  { id: '4', name: 'Pull-ups', sets: 3, reps: 12, weight: 0, completed: false },
];

export default function WorkoutScreen() {
  const navigation = useNavigation();
  const [exercises, setExercises] = useState<Exercise[]>(defaultExercises);
  const [completedExercise, setCompletedExercise] = useState<number | null>(null);

  const toggleComplete = (id: string) => {
    const updatedExercises = exercises.map(exercise =>
      exercise.id === id ? { ...exercise, completed: !exercise.completed } : exercise
    );
    setExercises(updatedExercises);

    if (updatedExercises.every(e => e.completed)) {
      alert('🎉 Workout Complete! All exercises finished!');
      navigation.goBack();
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Upper Body Strength</Text>
        <Text style={styles.headerSubtitle}>3 exercises • ~45 min</Text>
      </View>

      {exercises.map((exercise, index) => (
        <View key={exercise.id} style={styles.exerciseCard}>
          <View style={styles.exerciseHeader}>
            <View style={styles.exerciseInfo}>
              <Text style={styles.exerciseName}>{exercise.name}</Text>
              <Text style={styles.exerciseDetail}>
                {exercise.sets} sets × {exercise.reps} reps
              </Text>
              {exercise.weight > 0 && (
                <Text style={styles.exerciseWeight}>@ {exercise.weight}kg</Text>
              )}
            </View>
            <TouchableOpacity
              style={[
                styles.completeButton,
                exercise.completed && styles.completedButton
              ]}
              onPress={() => toggleComplete(exercise.id)}
            >
              <Text style={styles.completeButtonText}>
                {exercise.completed ? '✓' : '○'}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.progressDots}>
            {[0, 1, 2, 3, 4].map((_, i) => (
              <View
                key={i}
                style={[
                  styles.dot,
                  i < (index * 2) && styles.activeDot
                ]}
              />
            ))}
          </View>
        </View>
      ))}

      <TouchableOpacity
        style={styles.finishButton}
        onPress={() => {
          if (exercises.some(e => !e.completed)) {
            alert('⚠️ Please complete all exercises first!');
          } else {
            alert('🎉 Workout Complete!');
            navigation.goBack();
          }
        }}
      >
        <Text style={styles.finishButtonText}>Finish Workout</Text>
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
  exerciseCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  exerciseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  exerciseInfo: {
    flex: 1,
  },
  exerciseName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a1a2e',
    marginBottom: 4,
  },
  exerciseDetail: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 4,
  },
  exerciseWeight: {
    fontSize: 12,
    color: '#1a1a2e',
    fontWeight: '600',
  },
  completeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#e0e0e0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  completedButton: {
    backgroundColor: '#1a1a2e',
    borderColor: '#1a1a2e',
  },
  completeButtonText: {
    fontSize: 18,
    color: '#e0e0e0',
  },
  progressDots: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#e0e0e0',
  },
  activeDot: {
    backgroundColor: '#1a1a2e',
  },
  finishButton: {
    backgroundColor: '#1a1a2e',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    margin: 16,
  },
  finishButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
