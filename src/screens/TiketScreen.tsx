import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const TiketScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Halaman Ticket</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F6EF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
});

export default TiketScreen;
