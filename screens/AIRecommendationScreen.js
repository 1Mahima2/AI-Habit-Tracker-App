// screens/AIRecommendationScreen.js
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getAISuggestion } from '../utils/aiSuggest';

export default function AIRecommendationScreen() {
  const [loading, setLoading] = useState(false);
  const [suggestion, setSuggestion] = useState('');

  const generate = async () => {
    setLoading(true);
    try {
      const raw = await AsyncStorage.getItem('habits');
      const arr = raw ? JSON.parse(raw) : [];
      const summary = arr.length ? arr.map(h => h.title).join(', ') : 'no habits yet';
      const aiText = await getAISuggestion(summary);
      setSuggestion(aiText);
    } catch (e) {
      console.error(e);
      setSuggestion('Could not fetch suggestion.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 20 }}>
      <Text style={styles.header}>AI Habit Recommendation</Text>

      <TouchableOpacity style={styles.button} onPress={generate}>
        <Text style={styles.buttonText}>Get AI Suggestion</Text>
      </TouchableOpacity>

      {loading && <ActivityIndicator style={{ marginTop: 20 }} size="large" color="#1DB954" />}

      {suggestion ? (
        <View style={styles.card}>
          <Text style={styles.suggestion}>{suggestion}</Text>
        </View>
      ) : (
        <Text style={{ color: '#aaa', marginTop: 20 }}>No suggestion yet — press the button.</Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  header: { color: '#fff', fontSize: 22, textAlign: 'center', marginVertical: 20 },
  button: { backgroundColor: '#03dac6', padding: 14, borderRadius: 10, alignItems: 'center' },
  buttonText: { fontWeight: '700' },
  card: { backgroundColor: '#121212', marginTop: 20, padding: 16, borderRadius: 10 },
  suggestion: { color: '#fff', fontSize: 16, lineHeight: 22 }
});
