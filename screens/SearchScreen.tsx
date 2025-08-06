
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const SearchScreen: React.FC = ({ }) => {
  return (
    <View style={styles.container}>
      <Text>Search tab</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eee',
  },
});

export default SearchScreen;
