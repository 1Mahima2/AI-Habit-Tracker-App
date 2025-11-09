// screens/AddHabitScreen.js
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { v4 as uuidv4 } from 'uuid';

// Note: if uuid package is not installed, use a simple id generator below
// const uuidv4 = () => Date.now().toString();

export default function AddHabitScreen({ navigation }) {
  const [title, setTitle] = useState('');
  const [frequency, setFrequency] = useState('Daily');

  const save = async () => {
    if (!title.trim()) {
      alert('Please enter a habit name');
      return;
    }
    const id = (Date.now()).toString(); // simpler id without uuid dependency
    const newHabit = { id, title, frequency, done: false };
    try {
      const raw = await AsyncStorage.getItem('habits');
      const arr = raw ? JSON.parse(raw) : [];
      arr.push(newHabit);
      await AsyncStorage.setItem('habits', JSON.stringify(arr));
      navigation.goBack();
    } catch (e) {
      console.error('save habit', e);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add New Habit</Text>
      <TextInput style={styles.input} placeholder="Habit title (e.g., Drink water)" placeholderTextColor="#999" value={title} onChangeText={setTitle} />
      <TextInput style={styles.input} placeholder="Frequency (Daily / Weekly)" placeholderTextColor="#999" value={frequency} onChangeText={setFrequency} />

      <TouchableOpacity style={styles.button} onPress={save}>
        <Text style={styles.buttonText}>Save Habit</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, { backgroundColor: '#444', marginTop: 10 }]} onPress={() => navigation.goBack()}>
        <Text style={{ color: '#fff' }}>Cancel</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', padding: 20, paddingTop: 60 },
  title: { color: '#fff', fontSize: 22, marginBottom: 20 },
  input: { backgroundColor: '#121212', color: '#fff', padding: 12, borderRadius: 8, marginBottom: 12 },
  button: { backgroundColor: '#1DB954', padding: 14, borderRadius: 8, alignItems: 'center' },
  buttonText: { fontWeight: '700' }
});
