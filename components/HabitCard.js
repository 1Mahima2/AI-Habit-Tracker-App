// components/HabitCard.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function HabitCard({ habit, onToggle, onDelete }) {
  return (
    <View style={styles.card}>
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{habit.title}</Text>
        <Text style={styles.freq}>{habit.frequency}</Text>
      </View>

      <TouchableOpacity onPress={() => onToggle(habit.id)} style={styles.check}>
        <Text style={{ color: '#000', fontWeight: '700' }}>{habit.done ? '✓' : 'Mark'}</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => onDelete(habit.id)} style={styles.del}>
        <Text style={{ color: '#fff' }}>Del</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#121212',
    padding: 14,
    borderRadius: 10,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: { color: '#fff', fontSize: 16, fontWeight: '600' },
  freq: { color: '#aaa', fontSize: 12, marginTop: 4 },
  check: { backgroundColor: '#03dac6', padding: 8, borderRadius: 8, marginLeft: 8 },
  del: { backgroundColor: '#bb86fc', padding: 8, borderRadius: 8, marginLeft: 8 }
});
