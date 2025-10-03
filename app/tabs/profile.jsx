import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import {
    Modal,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { useFit } from "../../hooks/useFit";

export default function Profile() {
  const { currentUser, logout, updateProfile } = useFit();
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [name, setName] = useState(currentUser?.name || "");
  const [email, setEmail] = useState(currentUser?.email || "");

  const handleLogout = () => {
    logout();
    router.replace("/"); // back to login
  };

  const handleNavigateDone = () => {
    router.push("../done");
  };

  const handleSaveProfile = async () => {
    try {
      await updateProfile({ name, email });
      setEditModalVisible(false);
    } catch (err) {
      alert(err.message);
    }
  };

  if (!currentUser) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>No user logged in</Text>
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={() => router.replace("/")}
        >
          <Text style={styles.logoutText}>Go to Login</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Avatar and User Info */}
      <View style={styles.userSection}>
        <Ionicons name="person-circle-outline" size={120} color="#FF6B35" />
        <Text style={styles.name}>{currentUser.name}</Text>
        <Text style={styles.email}>{currentUser.email}</Text>
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => {
            setName(currentUser.name);
            setEmail(currentUser.email);
            setEditModalVisible(true);
          }}
        >
          <Text style={styles.editButtonText}>Edit Profile</Text>
        </TouchableOpacity>
      </View>

      {/* Buttons */}
      <View style={{ marginTop: 30 }}>
        <TouchableOpacity style={styles.doneButton} onPress={handleNavigateDone}>
          <Text style={styles.doneButtonText}>Completed Workouts</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.logoutButton, { marginTop: 15 }]}
          onPress={handleLogout}
        >
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      {/* Edit Profile Modal */}
      <Modal
        transparent
        animationType="slide"
        visible={editModalVisible}
        onRequestClose={() => setEditModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Edit Profile</Text>
            <TextInput
              style={styles.input}
              placeholder="Name"
              value={name}
              onChangeText={setName}
            />
            <TextInput
              style={styles.input}
              placeholder="Email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalButton, { backgroundColor: "#FF6B35" }]}
                onPress={handleSaveProfile}
              >
                <Text style={styles.modalButtonText}>Save</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, { backgroundColor: "#ccc" }]}
                onPress={() => setEditModalVisible(false)}
              >
                <Text style={styles.modalButtonText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 20, justifyContent: "space-between" },
  userSection: { alignItems: "center" },
  name: { fontSize: 24, fontWeight: "bold", color: "#FF6B35", marginTop: 10 },
  email: { fontSize: 16, color: "#555", marginTop: 5 },
  editButton: { marginTop: 10, backgroundColor: "#FFB85F", padding: 10, borderRadius: 10 },
  editButtonText: { color: "#fff", fontWeight: "bold" },
  doneButton: { backgroundColor: "#FFB85F", paddingVertical: 15, borderRadius: 15, alignItems: "center" },
  doneButtonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  logoutButton: { backgroundColor: "#FF6B35", paddingVertical: 15, borderRadius: 15, alignItems: "center" },
  logoutText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  title: { fontSize: 28, fontWeight: "bold", color: "#FF6B35", textAlign: "center" },
  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.5)", justifyContent: "center", alignItems: "center" },
  modalContainer: { width: "85%", backgroundColor: "#fff", borderRadius: 15, padding: 20 },
  modalTitle: { fontSize: 20, fontWeight: "bold", color: "#FF6B35", marginBottom: 15, textAlign: "center" },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 10, padding: 10, marginBottom: 15 },
  modalButtons: { flexDirection: "row", justifyContent: "space-around" },
  modalButton: { paddingVertical: 10, paddingHorizontal: 20, borderRadius: 10 },
  modalButtonText: { color: "#fff", fontWeight: "bold" },
});
