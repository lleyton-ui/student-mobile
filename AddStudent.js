import React, { useState } from 'react';
import { View, TextInput, Button, Text, StyleSheet } from 'react-native';
import axios from 'axios';

const AddStudent = () => {
  const [first_name, setFirstName] = useState('');
  const [last_name, setLastName] = useState('');
  const [age, setAge] = useState('');
  const [course, setCourse] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = () => {
    axios.post('http://127.0.0.1:8000/api/students/', {
      first_name,
      last_name,
      age,
      course,
    })
    .then(() => setMessage('Student added successfully!'))
    .catch((error) => setMessage('Error adding student.'));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Add New Student</Text>
      <TextInput placeholder="First Name" style={styles.input} value={first_name} onChangeText={setFirstName} />
      <TextInput placeholder="Last Name" style={styles.input} value={last_name} onChangeText={setLastName} />
      <TextInput placeholder="Age" style={styles.input} keyboardType="numeric" value={age} onChangeText={setAge} />
      <TextInput placeholder="Course" style={styles.input} value={course} onChangeText={setCourse} />
      <Button title="Add Student" onPress={handleSubmit} />
      <Text style={styles.message}>{message}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20 },
  header: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
  input: { borderWidth: 1, padding: 8, marginVertical: 5, borderRadius: 5 },
  message: { marginTop: 10, color: 'green' },
});

export default AddStudent;