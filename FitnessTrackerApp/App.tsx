import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  Alert,
  Image,
  ScrollView,
} from 'react-native';

type Workout = {
  id: string;
  name: string;
  duration: string;
  type: string;
  calories: string;
};

export default function App() {
  const [workoutName, setWorkoutName] = useState('');
  const [duration, setDuration] = useState('');
  const [type, setType] = useState('');
  const [calories, setCalories] = useState('');
  const [customWorkout, setCustomWorkout] = useState('');
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const [exerciseTypes, setExerciseTypes] = useState([
    'Running',
    'Cycling',
    'Weight Lifting',
    'Swimming',
    'Yoga',
    'HIIT',
  ]);

  const saveWorkout = () => {
    if (workoutName && duration && type && calories) {
      const newWorkout: Workout = {
        id: Math.random().toString(),
        name: workoutName,
        duration,
        type,
        calories,
      };

      setWorkouts((prevWorkouts) => [...prevWorkouts, newWorkout]);

      Alert.alert('Success', 'Workout recorded and saved!');
      setWorkoutName('');
      setDuration('');
      setType('');
      setCalories('');
    } else {
      Alert.alert('Error', 'Please fill out all fields.');
    }
  };

  const toggleDropdown = () => {
    setDropdownVisible(!dropdownVisible);
  };

  const selectExerciseType = (selectedType: string) => {
    setType(selectedType);
    setDropdownVisible(false);
  };

  const addCustomWorkout = () => {
    if (customWorkout.trim()) {
      setExerciseTypes((prevTypes) => [...prevTypes, customWorkout.trim()]);
      Alert.alert('Success', 'Workout has been added!');
      setCustomWorkout('');
    } else {
      Alert.alert('Error', 'Please enter a valid workout name.');
    }
  };

  return (
    <ScrollView style={styles.scrollContainer} contentContainerStyle={styles.container}>
      <Image source={require('./assets/TRACKER.png')} style={styles.logo} />

      <Text>Workout Name:</Text>
      <TextInput
        style={styles.input}
        value={workoutName}
        onChangeText={setWorkoutName}
        placeholder="Enter workout name"
      />

      <Text>Duration (minutes):</Text>
      <TextInput
        style={styles.input}
        value={duration}
        onChangeText={setDuration}
        placeholder="Enter duration"
        keyboardType="numeric"
      />

      <Text>Type of Exercise:</Text>
      <TouchableOpacity style={styles.dropdown} onPress={toggleDropdown}>
        <Text>{type || 'Select exercise type'}</Text>
      </TouchableOpacity>

      {dropdownVisible && (
        <ScrollView style={styles.dropdownScrollView}>
          {exerciseTypes.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.dropdownItem}
              onPress={() => selectExerciseType(item)}
            >
              <Text>{item}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}

      <Text>Or Add a New Workout:</Text>
      <TextInput
        style={styles.input}
        value={customWorkout}
        onChangeText={setCustomWorkout}
        placeholder="Enter a custom workout"
      />
      <TouchableOpacity style={styles.addButton} onPress={addCustomWorkout}>
        <Text style={styles.addButtonText}>Add Workout</Text>
      </TouchableOpacity>

      <Text>Calories Burnt:</Text>
      <TextInput
        style={styles.input}
        value={calories}
        onChangeText={setCalories}
        placeholder="Enter calories burnt"
        keyboardType="numeric"
      />

      {/* Custom Save Workout Button */}
      <TouchableOpacity style={styles.saveButton} onPress={saveWorkout}>
        <Text style={styles.saveButtonText}>Save Workout</Text>
      </TouchableOpacity>

      <Text style={styles.sectionTitle}>Recorded Workouts</Text>
      {workouts.length > 0 ? (
        <FlatList
          data={workouts}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.workoutItem}>
              <Text style={styles.workoutText}>
                <Text style={styles.workoutLabel}>Name:</Text> {item.name}
              </Text>
              <Text style={styles.workoutText}>
                <Text style={styles.workoutLabel}>Duration:</Text> {item.duration} min
              </Text>
              <Text style={styles.workoutText}>
                <Text style={styles.workoutLabel}>Type:</Text> {item.type}
              </Text>
              <Text style={styles.workoutText}>
                <Text style={styles.workoutLabel}>Calories:</Text> {item.calories}
              </Text>
            </View>
          )}
        />
      ) : (
        <Text>No workouts recorded yet.</Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    padding: 20,
    justifyContent: 'center',
  },
  logo: {
    width: 150,
    height: 150,
    resizeMode: 'contain',
    alignSelf: 'center',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 5,
    marginBottom: 10,
    width: '100%',
  },
  dropdown: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 5,
    marginBottom: 10,
    width: '100%',
    backgroundColor: '#f0f0f0',
  },
  dropdownScrollView: {
    maxHeight: 200, // Limit the height of the dropdown list
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    marginBottom: 10,
  },
  dropdownItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  sectionTitle: {
    fontSize: 20,
    marginVertical: 20,
    textAlign: 'center',
  },
  workoutItem: {
    backgroundColor: 'rgba(3, 70, 110, 0.6)', // Navy blue with lower opacity
    padding: 10,
    marginVertical: 5,
    borderRadius: 5,
  },
  workoutText: {
    fontSize: 16,
    color: '#fff', // White text for better contrast on navy background
  },
  workoutLabel: {
    fontWeight: 'bold',
  },
  saveButton: {
    backgroundColor: '#03466e', // Navy blue color for Save Workout button
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    marginVertical: 10,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  addButton: {
    backgroundColor: '#be1c2d', // Red color for Add Workout button
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
    marginVertical: 10,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
