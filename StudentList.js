import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import axios from 'axios';

const StudentList = () => {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/students/')
      .then(response => {
        setStudents(response.data);
      })
      .catch(error => {
        console.error('Error fetching students:', error);
      });
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Student List</Text>
      <FlatList
        data={students}
        keyExtractor={(item) => item.student_id.toString()}
        renderItem={({ item }) => (
          <Text>{item.first_name} {item.last_name} - {item.course}</Text>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20 },
  header: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
});

export default StudentList;