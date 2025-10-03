import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useFit } from "../hooks/useFit";

export default function Completed() {
  const { currentUser, subscribeDoneWorkouts } = useFit();
  const [doneWorkouts, setDoneWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!currentUser) return;
    setLoading(true);

    const unsubscribe = subscribeDoneWorkouts((data) => {
      setDoneWorkouts(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [currentUser]);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.detail}>Target: {item.target}</Text>
      <Text style={styles.detail}>Sets: {item.sets} | Reps: {item.reps}</Text>
      <Text style={styles.completedAt}>
        Completed at: {item.completedAt?.toDate().toLocaleString()}
      </Text>
    </View>
  );

  const handleBack = () => {
    router.push("/tabs/profile");
  };

  if (!currentUser) {
    return (
      <View style={styles.centeredContainer}>
        <Text style={styles.noUser}>Please sign in to view completed workouts.</Text>
      </View>
    );
  }

  if (loading) {
    return (
      <View style={styles.centeredContainer}>
        <ActivityIndicator size="large" color="#FF6B35" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Back Button */}
      <TouchableOpacity style={styles.backButton} onPress={handleBack}>
        <Ionicons name="arrow-back" size={28} color="#FF6B35" />
        <Text style={styles.backText}>Back</Text>
      </TouchableOpacity>

      {/* Title */}
      <Text style={styles.title}>Completed Workouts</Text>

      {/* List */}
      {doneWorkouts.length === 0 ? (
        <View style={styles.centeredContainer}>
          <Text style={styles.noWorkouts}>No completed workouts yet.</Text>
        </View>
      ) : (
        <FlatList
          data={doneWorkouts}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 100 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    paddingHorizontal: 20, 
    paddingTop: 60, // Increased padding to move content below status bar/camera
    backgroundColor: "#fff" 
  },

  backButton: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  backText: {
    color: "#FF6B35",
    fontWeight: "bold",
    fontSize: 16,
    marginLeft: 5,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FF6B35",
    textAlign: "center",
    marginVertical: 15,
  },

  card: {
    backgroundColor: "#D0F0C0",
    padding: 20,
    borderRadius: 20,
    marginVertical: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },

  name: { fontSize: 18, fontWeight: "bold", color: "#2E7D32", marginBottom: 5 },
  detail: { fontSize: 14, color: "#555", marginVertical: 2 },
  completedAt: { fontSize: 12, color: "#555", marginTop: 5, fontStyle: "italic" },

  noWorkouts: { textAlign: "center", color: "#555", marginTop: 20, fontSize: 16 },
  noUser: { textAlign: "center", color: "#555", marginTop: 20, fontSize: 16 },

  centeredContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
});
