import {
    addDoc,
    collection,
    deleteDoc,
    doc,
    getDocs,
    onSnapshot,
    orderBy,
    query,
    updateDoc,
    where,
} from "firebase/firestore";
import { createContext, useState } from "react";
import { db } from "../firebaseConfig";

export const FitContext = createContext();

export default function FitProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);

  // --- USER AUTH ---
  const createAccount = async ({ name, email, password }) => {
    const q = query(collection(db, "users"), where("email", "==", email));
    const snapshot = await getDocs(q);
    if (!snapshot.empty) throw new Error("Email already in use");
    const docRef = await addDoc(collection(db, "users"), { name, email, password, createdAt: new Date() });
    setCurrentUser({ id: docRef.id, name, email });
  };

  const signIn = async ({ email, password }) => {
    const q = query(collection(db, "users"), where("email", "==", email), where("password", "==", password));
    const snapshot = await getDocs(q);
    if (snapshot.empty) throw new Error("Invalid email or password");
    const docData = snapshot.docs[0];
    setCurrentUser({ id: docData.id, ...docData.data() });
    return { id: docData.id, ...docData.data() };
  };

  const logout = () => setCurrentUser(null);

  // --- PROFILE UPDATE ---
  const updateProfile = async ({ name, email }) => {
    if (!currentUser) throw new Error("No user logged in");
    const userRef = doc(db, "users", currentUser.id);
    await updateDoc(userRef, { name, email });
    setCurrentUser({ ...currentUser, name, email });
  };

  // --- WORKOUT LOGS ---
  const addWorkout = async ({ name, target, sets, reps }) => {
    if (!currentUser) throw new Error("No user logged in");
    const docRef = await addDoc(collection(db, "workouts"), { userId: currentUser.id, name, target, sets, reps, createdAt: new Date() });
    return docRef.id;
  };

  const deleteWorkout = async (workoutId) => {
    if (!currentUser) throw new Error("No user logged in");
    await deleteDoc(doc(db, "workouts", workoutId));
  };

  const completeWorkout = async (workout) => {
    if (!currentUser) throw new Error("No user logged in");
    await addDoc(collection(db, "done"), { userId: currentUser.id, ...workout, completedAt: new Date() });
    await deleteWorkout(workout.id);
  };

  const subscribeWorkouts = (callback) => {
    if (!currentUser) return () => {};
    const q = query(collection(db, "workouts"), where("userId", "==", currentUser.id), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      callback(data);
    });
    return unsubscribe;
  };

  const subscribeDoneWorkouts = (callback) => {
  if (!currentUser) return () => {};
  const q = query(
    collection(db, "done"),
    where("userId", "==", currentUser.id),
    orderBy("completedAt", "desc")
  );

  const unsubscribe = onSnapshot(q, (snapshot) => {
    const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    callback(data);
  });

  return unsubscribe;
};


  return (
    <FitContext.Provider value={{ createAccount, signIn, logout, updateProfile, currentUser, addWorkout, deleteWorkout, completeWorkout, subscribeWorkouts, subscribeDoneWorkouts, }}>
      {children}
    </FitContext.Provider>
  );
}
