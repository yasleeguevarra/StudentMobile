import React from 'react';
import { View, Text, Button, StyleSheet, ScrollView } from 'react-native';


export default function ConfirmationScreen({ route, navigation }) {
  const { formData } = route.params;


  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Confirmation</Text>
      <Text style={styles.item}>Student ID: {formData.student_id}</Text>
      <Text style={styles.item}>Full Name: {formData.full_name}</Text>
      <Text style={styles.item}>Course: {formData.course}</Text>
      <Text style={styles.item}>Year Level: {formData.year_level}</Text>
      

      <View style={styles.button}>
        <Button color="#6D94C5" title="Go Back" onPress={() => navigation.goBack()} />
      </View>
    </ScrollView>
  );
}


const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#CBDCEB',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
    color: '#6D94C5',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  item: {
    width: '60%',
    fontSize: 16,
    color: '#6D94C5',
    backgroundColor: '#CBDCEB',
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
  button: {
    marginTop: 20,
    width: '30%',
    backgroundColor: '#CBDCEB',
    borderRadius: 5,
    overflow: 'hidden',
  },
});
