// screens/DashboardScreen.js
import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import HabitCard from '../components/HabitCard';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase';

export default function DashboardScreen({ navigation }) {
  const [habits, setHabits] = useState([]);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', loadHabits);
    loadHabits();
    return unsubscribe;
  }, [navigation]);

  async function loadHabits() {
    try {
      const raw = await AsyncStorage.getItem('habits');
      const list = raw ? JSON.parse(raw) : [];
      setHabits(list);
    } catch (e) {
      console.error('loadHabits', e);
    }
  }

  const toggleDone = async (id) => {
    const updated = habits.map(h => h.id === id ? { ...h, done: !h.done } : h);
    setHabits(updated);
    await AsyncStorage.setItem('habits', JSON.stringify(updated));
  };

  const deleteHabit = async (id) => {
    const updated = habits.filter(h => h.id !== id);
    setHabits(updated);
    await AsyncStorage.setItem('habits', JSON.stringify(updated));
  };

  const handleLogout = async () => {
    await signOut(auth);
    navigation.replace('Login');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Habits</Text>

      <ScrollView style={{ width: '100%', padding: 20 }}>
        {habits.length === 0 && <Text style={{ color: '#aaa', textAlign: 'center' }}>No habits yet. Add one!</Text>}
        {habits.map(h => (
          <HabitCard key={h.id} habit={h} onToggle={toggleDone} onDelete={deleteHabit} />
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.primary} onPress={() => navigation.navigate('AddHabit')}>
          <Text style={{ fontWeight: '700' }}>+ Add Habit</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondary} onPress={() => navigation.navigate('AIRecommendation')}>
          <Text style={{ fontWeight: '700' }}>AI Suggestion</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.logout} onPress={handleLogout}>
          <Text style={{ color: '#fff' }}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}


const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', paddingTop: 40 },
  title: { color: '#fff', textAlign: 'center', fontSize: 22, marginBottom: 12 },
  footer: { flexDirection: 'row', justifyContent: 'space-around', padding: 12, borderTopWidth: 0.5, borderTopColor: '#222' },
  primary: { backgroundColor: '#1DB954', padding: 12, borderRadius: 8, minWidth: 100, alignItems: 'center' },
  secondary: { backgroundColor: '#03dac6', padding: 12, borderRadius: 8, minWidth: 100, alignItems: 'center' },
  logout: { backgroundColor: '#bb86fc', padding: 12, borderRadius: 8, minWidth: 100, alignItems: 'center' }
});
