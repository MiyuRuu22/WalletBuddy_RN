import React, { useState } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Alert,
} from "react-native";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../services/firebase"; // firebase config path

export default function LoginScreen({ navigation }: any) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

const handleLogin = async () => {
    try {
        await signInWithEmailAndPassword(auth, email, password);
        navigation.replace("Home"); // navigate to home on successful login
    } catch (error: any) {
        Alert.alert("Login failed", error.message);
    }
};

    return (
        <View style={styles.container}>
            <Text style={styles.title}>WalletBuddy</Text>
            <Text style={styles.subtitle}>Welcome!</Text>
            
            <TextInput
                style={styles.input}
                placeholder="Email"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
            />
            
            <TextInput
                style={styles.input}
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
            />
            
            <TouchableOpacity style={styles.button} onPress={handleLogin}>
                <Text style={styles.buttonText}>Login</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.navigate("Signup")}>
                <Text style={styles.link}>Don’t have an account? Sign up</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#0f172a",
        justifyContent: "center",
        padding: 24,
    },
    title: {
        fontSize: 32,
        fontWeight: "bold",
        color: "#e5e7eb",
        textAlign: "center",
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        color: "#94a3b8",
        textAlign: "center",
        marginBottom: 32,
    },
    input: {
        backgroundColor: "#1e293b",
        color: "#e5e7eb",
        padding: 14,
        borderRadius: 10,
        marginBottom: 16,
        fontSize: 16,
    },
    button: {
        backgroundColor: "#38bdf8",
        padding: 16,
        borderRadius: 12,
        alignItems: "center",
        marginTop: 8,
    },
    buttonText: {
        color: "#020617",
        fontSize: 16,
        fontWeight: "bold",
    },
    link: {
        color: "#38bdf8",
        textAlign: "center",
        marginTop: 24,
    },
});