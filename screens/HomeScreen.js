import React, { useState } from 'react';
import {
  View, Text, TextInput, ScrollView,
  TouchableOpacity, StyleSheet, Alert, Switch
} from 'react-native';

export default function HomeScreen({ navigation, route }) {
  const [alerts, setAlerts] = useState(true);
  const [contact, setContact] = useState('');

  const sos = () => {
    Alert.alert(
      'SOS Emergency',
      'Demo emergency alert activated!'
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>

      <Text style={styles.title}>SafeGuard</Text>

      <Text style={styles.welcome}>
        Welcome, {route.params?.name || 'User'}!
      </Text>

      <Text style={styles.subtitle}>
        Personal Safety Dashboard
      </Text>

      <TouchableOpacity
        style={styles.sosButton}
        onPress={sos}
      >
        <Text style={styles.buttonText}>SOS Emergency</Text>
      </TouchableOpacity>

      <View style={styles.card}>
        <Text style={styles.heading}>Emergency Contact</Text>

        <TextInput
          style={styles.input}
          placeholder="Enter contact number"
          keyboardType="phone-pad"
          value={contact}
          onChangeText={setContact}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={() =>
            Alert.alert(
              'Contact',
              contact ? 'Contact entered' : 'Enter a number'
            )
          }
        >
          <Text style={styles.buttonText}>Confirm Contact</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.heading}>Safety Tips</Text>
        <Text style={styles.tip}>• Avoid isolated areas.</Text>
        <Text style={styles.tip}>• Keep emergency contacts ready.</Text>
        <Text style={styles.tip}>• Stay aware of your surroundings.</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.heading}>Safety Alerts</Text>

        <Switch
          value={alerts}
          onValueChange={setAlerts}
        />
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => Alert.alert(
          'Incident Reporting',
          'Demo incident report opened.'
        )}
      >
        <Text style={styles.buttonText}>Report Incident</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.logout}
        onPress={() => navigation.reset({
          index: 0,
          routes: [{ name: 'Login' }]
        })}
      >
        <Text style={styles.buttonText}>Logout</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#F0F5FA',
    padding: 25,
    paddingTop: 60,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#1565C0',
    textAlign: 'center',
  },
  welcome: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 15,
  },
  subtitle: {
    fontSize: 16,
    color: '#555',
    marginBottom: 20,
  },
  sosButton: {
    backgroundColor: '#D32F2F',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 15,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
  },
  heading: {
    fontSize: 19,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
  },
  tip: {
    fontSize: 15,
    marginBottom: 8,
  },
  button: {
    backgroundColor: '#1565C0',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
  },
  logout: {
    backgroundColor: '#555555',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
});