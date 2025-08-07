import { WelcomeModalProps } from '@types/WelcomeModalProps';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { Button } from 'react-native-paper';

const WelcomeModal: React.FC<WelcomeModalProps> = ({ visible, onClose }) => {
  const { t } = useTranslation();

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
          <Text style={styles.modalTitle}>{t('welcomeModal.title')}</Text>
          <Text style={styles.modalJoke}>{t('welcomeModal.joke')}</Text>
          <Text style={styles.modalText}>
            {t('welcomeModal.message')}
          </Text>
          <Button mode="contained" onPress={onClose}>
            {t('welcomeModal.button')}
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
