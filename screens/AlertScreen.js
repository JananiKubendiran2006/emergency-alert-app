import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Alert,
} from "react-native";
import {
  collection,
  addDoc,
  query,
  orderBy,
  limit,
  onSnapshot,
  serverTimestamp,
} from "firebase/firestore";
import { signOut } from "firebase/auth";
import { db, auth } from "../firebaseConfig";

// Fallback demo image so the screen shows something even before
// any real alert has been published to Firestore.
const DEFAULT_IMAGE =
  "https://images.unsplash.com/photo-1587560699334-cc4ff634909a?w=600&auto=format&fit=crop&q=60";

export default function AlertScreen({ isGuest }) {
  const [alert, setAlert] = useState(null);
  const [loading, setLoading] = useState(true);

  // New alert form (acts as the "publish" side for this demo)
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [publishing, setPublishing] = useState(false);

  useEffect(() => {
    const q = query(
      collection(db, "emergencyAlerts"),
      orderBy("timestamp", "desc"),
      limit(1)
    );
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        if (!snapshot.empty) {
          setAlert(snapshot.docs[0].data());
        }
        setLoading(false);
      },
      (err) => {
        console.log("Firestore read error:", err.message);
        setLoading(false);
      }
    );
    return () => unsubscribe();
  }, []);

  const handlePublish = async () => {
    if (!title || !message) {
      Alert.alert("Missing info", "Enter at least a title and message.");
      return;
    }
    setPublishing(true);
    try {
      await addDoc(collection(db, "emergencyAlerts"), {
        title,
        message,
        imageUrl: imageUrl || DEFAULT_IMAGE,
        timestamp: serverTimestamp(),
      });
      setTitle("");
      setMessage("");
      setImageUrl("");
    } catch (err) {
      Alert.alert("Publish failed", err.message);
    } finally {
      setPublishing(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 20 }}>
      <View style={styles.headerRow}>
        <Text style={styles.header}>🚨 Live Emergency Alert</Text>
        {!isGuest && (
          <TouchableOpacity onPress={() => signOut(auth)}>
            <Text style={styles.logout}>Logout</Text>
          </TouchableOpacity>
        )}
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#B00020" style={{ marginTop: 30 }} />
      ) : (
        <View style={styles.card}>
          <Image
            source={{ uri: (alert && alert.imageUrl) || DEFAULT_IMAGE }}
            style={styles.image}
          />
          <Text style={styles.alertTitle}>
            {(alert && alert.title) || "No alerts yet"}
          </Text>
          <Text style={styles.alertMessage}>
            {(alert && alert.message) ||
              "Publish an alert below to see it appear here in real time."}
          </Text>
        </View>
      )}

      <View style={styles.divider} />

      <Text style={styles.formHeader}>Publish a new alert</Text>
      <TextInput
        style={styles.input}
        placeholder="Title (e.g. Flood Warning - Zone 4)"
        value={title}
        onChangeText={setTitle}
      />
      <TextInput
        style={[styles.input, { height: 80 }]}
        placeholder="Message"
        multiline
        value={message}
        onChangeText={setMessage}
      />
      <TextInput
        style={styles.input}
        placeholder="Image URL (optional)"
        autoCapitalize="none"
        value={imageUrl}
        onChangeText={setImageUrl}
      />

      {publishing ? (
        <ActivityIndicator size="large" color="#B00020" style={{ marginTop: 10 }} />
      ) : (
        <TouchableOpacity style={styles.publishButton} onPress={handlePublish}>
          <Text style={styles.publishButtonText}>Publish Alert</Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF5F5" },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  header: { fontSize: 22, fontWeight: "bold", color: "#B00020" },
  logout: { color: "#B00020", textDecorationLine: "underline" },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  image: { width: "100%", height: 180, borderRadius: 10, marginBottom: 12 },
  alertTitle: { fontSize: 18, fontWeight: "700", marginBottom: 6 },
  alertMessage: { fontSize: 14, color: "#444" },
  divider: { height: 1, backgroundColor: "#eee", marginVertical: 24 },
  formHeader: { fontSize: 16, fontWeight: "600", marginBottom: 10 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
    backgroundColor: "#fff",
  },
  publishButton: {
    backgroundColor: "#B00020",
    padding: 14,
    borderRadius: 8,
    marginTop: 6,
    marginBottom: 40,
  },
  publishButtonText: { color: "#fff", textAlign: "center", fontWeight: "600" },
});