import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    FlatList,
    Modal,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { useFit } from "../../hooks/useFit";

export default function Workout() {
  const { subscribeWorkouts, currentUser, deleteWorkout, completeWorkout } = useFit();
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedWorkout, setSelectedWorkout] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [optionsModalVisible, setOptionsModalVisible] = useState(false);

  useEffect(() => {
    if (!currentUser) return;
    setLoading(true);

    const unsubscribe = subscribeWorkouts((data) => {
      setWorkouts(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [currentUser]);

  const handleDeleteWorkout = async () => {
    if (!selectedWorkout) return;
    await deleteWorkout(selectedWorkout.id);
    setOptionsModalVisible(false);
  };

  const handleWorkoutPress = (workout) => {
    setSelectedWorkout(workout);
    setModalVisible(true);
  };

  const handleMarkDone = async () => {
    if (!selectedWorkout) return;
    await completeWorkout(selectedWorkout);
    setModalVisible(false);
  };

  const renderItem = ({ item }) => (
    <View style={styles.workoutCard}>
      <TouchableOpacity onPress={() => handleWorkoutPress(item)}>
        <Text style={styles.workoutName}>{item.name}</Text>
        <Text style={styles.workoutTarget}>Target: {item.target}</Text>
        <Text style={styles.workoutDetail}>
          Sets: {item.sets} | Reps: {item.reps}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.optionsButton}
        onPress={() => {
          setSelectedWorkout(item);
          setOptionsModalVisible(true);
        }}
      >
        <Ionicons name="ellipsis-vertical" size={24} color="#555" />
      </TouchableOpacity>
    </View>
  );

  if (!currentUser) {
    return (
      <View style={styles.container}>
        <Text style={styles.noUserText}>
          Please sign in to view your workouts.
        </Text>
      </View>
    );
  }

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#FF6B35" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {workouts.length === 0 ? (
        <Text style={styles.noWorkoutsText}>
          You have not added any workouts yet.
        </Text>
      ) : (
        <FlatList
          data={workouts}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 100 }}
        />
      )}

      {/* Workout Done Modal */}
      <Modal
        transparent
        visible={modalVisible}
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>
              Did you complete "{selectedWorkout?.name}"?
            </Text>
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalButton, { backgroundColor: "#FF6B35" }]}
                onPress={handleMarkDone}
              >
                <Text style={styles.modalButtonText}>Yes</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, { backgroundColor: "#ccc" }]}
                onPress={() => setModalVisible(false)}
              >
                <Text style={[styles.modalButtonText, { color: "#000" }]}>No</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Options Modal */}
      <Modal
        transparent
        visible={optionsModalVisible}
        animationType="slide"
        onRequestClose={() => setOptionsModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>
              Options for "{selectedWorkout?.name}"
            </Text>
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalButton, { backgroundColor: "#FF6B35" }]}
                onPress={handleDeleteWorkout}
              >
                <Text style={styles.modalButtonText}>Delete</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, { backgroundColor: "#ccc" }]}
                onPress={() => setOptionsModalVisible(false)}
              >
                <Text style={[styles.modalButtonText, { color: "#000" }]}>Exit</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  workoutCard: {
    backgroundColor: "#FFE8D6",
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  workoutName: { fontSize: 18, fontWeight: "bold", color: "#FF6B35" },
  workoutTarget: { fontSize: 14, color: "#555", marginVertical: 5 },
  workoutDetail: { fontSize: 14, color: "#555" },
  optionsButton: { padding: 5 },
  noWorkoutsText: { textAlign: "center", color: "#555", marginTop: 20, fontSize: 16 },
  noUserText: { textAlign: "center", color: "#555", marginTop: 20, fontSize: 16 },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    width: "85%",
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 20,
  },
  modalTitle: { fontSize: 18, fontWeight: "bold", color: "#FF6B35", marginBottom: 20 },
  modalButtons: { flexDirection: "row", justifyContent: "space-around" },
  modalButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  modalButtonText: { color: "#fff", fontWeight: "bold" },
});
