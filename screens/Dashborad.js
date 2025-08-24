import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Dashboard({ navigation }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loadUser = async () => {
      const storedUser = await AsyncStorage.getItem("user");
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    };
    loadUser();
  }, []);

  const handleLogout = async () => {
    await AsyncStorage.removeItem("user");
    navigation.replace("Home");
  };

  if (!user) return null;

  return (
    <View style={styles.container}>
      {/* Profile Image */}
      <Image
        source={{ uri: "https://i.ibb.co/ZYW3VTp/brown-brim.png" }} 
        style={styles.avatar}
      />

      {/* Name */}
      <Text style={styles.name}>{user.name}</Text>
      {/* <Text style={styles.role}>Developer</Text> */}

      {/* Info Card */}
      <View style={styles.card}>
        <Text style={styles.label}>📧 Email:</Text>
        <Text style={styles.value}>{user.email}</Text>

        <Text style={styles.label}>📞 Phone:</Text>
        <Text style={styles.value}>{user.phone}</Text>

        <Text style={styles.label}>🏢 Company:</Text>
        <Text style={styles.value}>Chetu India Pvt. Ltd.</Text>
       
       
        <Text style={styles.label}>💼 Designation:</Text>
        <Text style={styles.value}>React Native Developer</Text>

      </View>

      {/* Logout */}
      <TouchableOpacity style={styles.button} onPress={handleLogout}>
        <Text style={styles.buttonText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", padding: 20, backgroundColor: "#f4f6f9" },
  avatar: { width: 100, height: 100, borderRadius: 50, marginBottom: 15 },
  name: { fontSize: 24, fontWeight: "bold", color: "#222" },
  role: { fontSize: 16, color: "#555", marginBottom: 20},
  card: {
    width: "100%",
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
  },
  label: { fontSize: 14, fontWeight: "600", marginTop: 10, color: "#333" },
  value: { fontSize: 16, color: "#555" },
  button: {
    backgroundColor: "#FF3B30",
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 10,
  },
  buttonText: { color: "#fff", fontSize: 18, fontWeight: "600" },
});
