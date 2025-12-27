import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { auth } from "../services/firebase";
import { signOut } from "firebase/auth";

export default function HomeScreen({ navigation }: any) {
  const handleLogout = async () => {
    await signOut(auth);
    navigation.replace("Login");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Welcome! You are logged in.</Text>
      <Button title="Logout" onPress={handleLogout} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  text: { fontSize: 18, marginBottom: 16 },
});
