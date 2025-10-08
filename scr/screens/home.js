import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, Button, TextInput, FlatList, SafeAreaView, Alert } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { API_BASE } from '../config/api';


const home = () => {
  const { user, signOut } = useAuth();
  const [items, setItems] = useState([]);
  const [title, setTitle] = useState('');
  const [profile, setProfile] = useState(null);

  async function fetchItems() {
    try {
      const res = await fetch(`${API_BASE}/items`);
      const data = await res.json();
      setItems(data);
    } catch (err) {
      console.warn('Fetch error:', err.message || err);
    }
  }

  async function createItem() {
    if (!title) return;
    try {
      await fetch(`${API_BASE}/items`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ title }) });
      setTitle('');
      fetchItems();
    } catch (err) {
      console.warn('Create error:', err.message || err);
    }
  }

  async function loadProfile() {
    try {
      // user is supplied by context; just set it
      if (user) setProfile(user);
    } catch (err) {
      console.warn('Profile load error', err.message || err);
    }
  }

  async function logout() {
    await signOut();
  }

  useEffect(() => { fetchItems(); loadProfile(); }, []);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Items</Text>
      <Text style={styles.sub}>API: {API_BASE}</Text>
      {profile && <Text style={styles.sub}>Hello, {profile.name}</Text>}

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
      <View style={{ height: 8 }} />
      <Button title="Logout" onPress={logout} color="#b00020" />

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

export default home;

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
