
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const HomeScreen: React.FC = ({ }) => {

  return (
    <View style={styles.container}>
      <Text>Home tab</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});

export default HomeScreen;
