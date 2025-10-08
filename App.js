import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, Button, TextInput, FlatList, SafeAreaView } from 'react-native';
import axios from 'axios';

const API_BASE = 'https://45bb2hfl-4000.inc1.devtunnels.ms/api';

const App = () => {
  const [items, setItems] = useState([]);
  const [title, setTitle] = useState('');

  const fetchItems = async () => {
    try {
      const { data } = await axios.get(`${API_BASE}/items`);
      setItems(data);
    } catch (err) {
      console.warn('Fetch error:', err.message);
    }
  };

  const createItem = async () => {
    if (!title) return;
    try {
      await axios.post(`${API_BASE}/items`, { title });
      setTitle('');
      fetchItems();
    } catch (err) {
      console.warn('Create error:', err.message);
    }
  };

  useEffect(() => { fetchItems(); }, []);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Items</Text>
      <Text style={styles.sub}>API: {API_BASE}</Text>

      <View style={styles.inputRow}>
        <TextInput
          placeholder="New title"
          value={title}
          onChangeText={setTitle}
          style={styles.input}
        />
        <Button title="Add" onPress={createItem} />
      </View>

      <Button title="Refresh" onPress={fetchItems} />

      <FlatList
        data={items}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.title}>{item.title}</Text>
            {item.description && <Text style={styles.desc}>{item.description}</Text>}
          </View>
        )}
      />
    </SafeAreaView>
  );
};

export default App;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  header: { fontSize: 20, fontWeight: '600', marginBottom: 8 },
  sub: { color: '#888', marginBottom: 12 },
  inputRow: { flexDirection: 'row', marginBottom: 12 },
  input: { flex: 1, borderWidth: 1, borderColor: '#ccc', padding: 8, marginRight: 8, borderRadius: 4 },
  item: { padding: 12, borderBottomWidth: 1, borderBottomColor: '#eee' },
  title: { fontSize: 16, fontWeight: '500' },
  desc: { color: '#666' },
});
