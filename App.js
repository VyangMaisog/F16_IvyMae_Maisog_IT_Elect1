import React from 'react';
import { SafeAreaView, Text, StyleSheet, StatusBar } from 'react-native';
import CounterApp from './CounterApp';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <Text style={styles.title}>Counter App</Text>
      <CounterApp />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingTop: 12 },
  title: { fontSize: 24, fontWeight: '700', textAlign: 'center', marginVertical: 12 },
});