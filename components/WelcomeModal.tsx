import { WelcomeModalProps } from '@types/WelcomeModalProps';
import React from 'react';
import { Modal, View, Text, StyleSheet, Pressable } from 'react-native';
import { Button } from 'react-native-paper';

const WelcomeModal: React.FC<WelcomeModalProps> = ({ visible, onClose }) => {
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      statusBarTranslucent={true}
      onRequestClose={onClose}
    >
      <Pressable style={styles.centeredView} onPress={onClose}>
        <View style={styles.modalView} onStartShouldSetResponder={() => true} onResponderRelease={(e) => e.stopPropagation()}>
          <Text style={styles.modalTitle}>Welcome to Moment !</Text>
          <Text style={styles.modalJoke}>The outdated date/time library ? No, the brand new app !</Text>
          <Text style={styles.modalText}>
            This is a simple photo browsing app. You can search for photos, view them in a modal, and even pinch to zoom on the home screen to change the grid layout!
          </Text>
          <Button mode="contained" onPress={onClose}>
            Got it!
          </Button>
        </View>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalView: {
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    gap: 20
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  modalJoke: {
    textAlign: 'center',
    fontStyle: 'italic',
    fontSize: 10,
  },
  modalText: {
    textAlign: 'center',
    fontSize: 16,
  },
});

export default WelcomeModal;
