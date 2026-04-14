import React, { useState, useEffect, useRef } from "react";
import { View, Text, Button, StyleSheet, TextInput } from "react-native";
import { SafeAreaProvider } from 'react-native-safe-area-context';


export default function App() {

  // useState
  const [count, setCount] = useState(0);

  // useState untuk waktu
  const [time, setTime] = useState(0);

  // useRef untuk menyimpan timer
  const timerRef = useRef(null);

  // useEffect (timer berjalan tiap 1 detik)
  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTime((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, []);

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Demo React Hooks</Text>

      {/* Timer */}
      <View style={styles.card}>
        <Text style={styles.subtitle}>useEffect - Timer</Text>
        <Text style={styles.bigText}>{time} detik</Text>
      </View>

      {/* Counter */}
      <View style={styles.card}>
        <Text style={styles.subtitle}>useState - Counter</Text>
        <Text style={styles.bigText}>{count}</Text>

        <Button
          title="Tambah"
          onPress={() => setCount(count + 1)}
        />
      </View>

      {/* useRef */}
      <View style={styles.card}>
        <Text style={styles.subtitle}>useRef - Focus Input</Text>

        <InputFocus />
      </View>

    </View>
  );
}

function InputFocus() {
  const inputRef = useRef(null);

  return (
    <View>
      <TextInput
        ref={inputRef}
        placeholder="Ketik disini..."
        style={styles.input}
      />

      <Button
        title="Fokus Input"
        onPress={() => inputRef.current.focus()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 30,
  },
  card: {
    backgroundColor: "#fff",
    padding: 20,
    marginBottom: 20,
    borderRadius: 10,
    elevation: 3,
  },
  subtitle: {
    fontSize: 18,
    marginBottom: 10,
    fontWeight: "bold",
  },
  bigText: {
    fontSize: 30,
    textAlign: "center",
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 10,
  },
});