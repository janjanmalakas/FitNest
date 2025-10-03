import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Alert, FlatList, Modal, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useFit } from "../../hooks/useFit";

// Predefined recommended workouts
const recommendedWorkouts = [
  { id: "1", name: "Push Ups", target: "Chest & Triceps" },
  { id: "2", name: "Squats", target: "Legs & Glutes" },
  { id: "3", name: "Plank", target: "Core Strength" },
  { id: "4", name: "Bicep Curls", target: "Biceps" },
  { id: "5", name: "Lunges", target: "Legs & Glutes" },
];

export default function Home() {
  const { addWorkout } = useFit()

  const [modalVisible, setModalVisible] = useState(false);
  const [customModalVisible, setCustomModalVisible] = useState(false);
  const [selectedWorkout, setSelectedWorkout] = useState(null);

  const [workoutName, setWorkoutName] = useState("");
  const [workoutTarget, setWorkoutTarget] = useState("");
  const [sets, setSets] = useState("");
  const [reps, setReps] = useState("");

  // --- Recommended workout logging ---
  const handleSelectWorkout = (workout) => {
    setSelectedWorkout(workout);
    setSets("");
    setReps("");
    setModalVisible(true);
  };

  const handleAddRecommendedWorkout = async () => {
    if (!sets || !reps) return Alert.alert("Error", "Please enter sets and reps");
    try {
      await addWorkout({
        name: selectedWorkout.name,
        target: selectedWorkout.target,
        sets,
        reps,
      });
      setModalVisible(false);
      setSelectedWorkout(null);
      Alert.alert("Success", "Workout saved!");
    } catch (error) {
      Alert.alert("Error", error.message);
    }
  };

  // --- Custom workout creation ---
  const handleAddCustomWorkout = async () => {
    if (!workoutName || !workoutTarget || !sets || !reps)
      return Alert.alert("Error", "Please fill all fields");

    try {
      await addWorkout({
        name: workoutName,
        target: workoutTarget,
        sets,
        reps,
      });
      setWorkoutName("");
      setWorkoutTarget("");
      setSets("");
      setReps("");
      setCustomModalVisible(false);
      Alert.alert("Success", "Custom workout saved!");
    } catch (error) {
      Alert.alert("Error", error.message);
    }
  };

  const renderRecommendationItem = ({ item }) => (
    <TouchableOpacity style={styles.workoutCard} onPress={() => handleSelectWorkout(item)}>
      <Text style={styles.workoutName}>{item.name}</Text>
      <Text style={styles.workoutTarget}>{item.target}</Text>
      <Text style={styles.addText}>Tap to log sets & reps</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Recommended Workouts</Text>
      <FlatList
        data={recommendedWorkouts}
        keyExtractor={(item) => item.id}
        renderItem={renderRecommendationItem}
        contentContainerStyle={{ paddingBottom: 100 }}
      />

      {/* Add custom workout */}
      <TouchableOpacity style={styles.addButton} onPress={() => setCustomModalVisible(true)}>
        <Ionicons name="add" size={30} color="#fff" />
      </TouchableOpacity>

      {/* --- Recommended Workout Modal --- */}
      <Modal animationType="slide" transparent visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>{selectedWorkout?.name}</Text>
            <Text style={styles.modalSubtitle}>Target: {selectedWorkout?.target}</Text>

            <TextInput placeholder="Sets" style={styles.input} value={sets} onChangeText={setSets} keyboardType="numeric" />
            <TextInput placeholder="Reps" style={styles.input} value={reps} onChangeText={setReps} keyboardType="numeric" />

            <View style={styles.modalButtons}>
              <TouchableOpacity style={[styles.modalButton, { backgroundColor: "#FF6B35" }]} onPress={handleAddRecommendedWorkout}>
                <Text style={styles.modalButtonText}>Save</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.modalButton, { backgroundColor: "#ccc" }]} onPress={() => setModalVisible(false)}>
                <Text style={styles.modalButtonText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* --- Custom Workout Modal --- */}
      <Modal animationType="slide" transparent visible={customModalVisible} onRequestClose={() => setCustomModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Add Custom Workout</Text>

            <TextInput placeholder="Workout Name" style={styles.input} value={workoutName} onChangeText={setWorkoutName} />
            <TextInput placeholder="Workout Target" style={styles.input} value={workoutTarget} onChangeText={setWorkoutTarget} />
            <TextInput placeholder="Sets" style={styles.input} value={sets} onChangeText={setSets} keyboardType="numeric" />
            <TextInput placeholder="Reps" style={styles.input} value={reps} onChangeText={setReps} keyboardType="numeric" />

            <View style={styles.modalButtons}>
              <TouchableOpacity style={[styles.modalButton, { backgroundColor: "#FF6B35" }]} onPress={handleAddCustomWorkout}>
                <Text style={styles.modalButtonText}>Save</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.modalButton, { backgroundColor: "#ccc" }]} onPress={() => setCustomModalVisible(false)}>
                <Text style={styles.modalButtonText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

// --- Styles ---
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 24, fontWeight: "bold", color: "#FF6B35", marginBottom: 10 },
  workoutCard: { backgroundColor: "#FFE8D6", padding: 20, borderRadius: 15, marginBottom: 15 },
  workoutName: { fontSize: 18, fontWeight: "bold", color: "#FF6B35" },
  workoutTarget: { fontSize: 14, color: "#555", marginVertical: 5 },
  addText: { fontSize: 12, color: "#888", fontStyle: "italic" },
  addButton: { backgroundColor: "#FF6B35", width: 60, height: 60, borderRadius: 30, alignItems: "center", justifyContent: "center", position: "absolute", bottom: 30, right: 30, elevation: 5 },
  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.5)", justifyContent: "center", alignItems: "center" },
  modalContainer: { width: "90%", backgroundColor: "#fff", borderRadius: 15, padding: 20 },
  modalTitle: { fontSize: 20, fontWeight: "bold", color: "#FF6B35", marginBottom: 5 },
  modalSubtitle: { fontSize: 14, color: "#555", marginBottom: 15 },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 10, padding: 12, marginBottom: 10 },
  modalButtons: { flexDirection: "row", justifyContent: "space-between", marginTop: 10 },
  modalButton: { flex: 1, padding: 12, borderRadius: 10, alignItems: "center", marginHorizontal: 5 },
  modalButtonText: { color: "#fff", fontWeight: "bold" },
});
