
import { Photo } from '@types/Photo';
import { PhotoModalContextType } from '@types/PhotoModalContextType';
import React, { createContext, ReactNode, useContext, useState } from 'react';
import { ActivityIndicator, Dimensions, Image, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const PhotoModalContext = createContext<PhotoModalContextType | undefined>(undefined);

export const PhotoModalProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState<Photo | null>(null);
  const [imageLoading, setImageLoading] = useState<boolean>(true);

  const toggleModal = (image?: Photo) => {
    setSelectedImage(image || null);
    setModalVisible(!!image);
    setImageLoading(!image);
  };

  return (
    <PhotoModalContext.Provider value={{ toggleModal }}>
      {children}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => toggleModal()}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            {selectedImage && (
              <>
                <View style={styles.imageView}>
                  {imageLoading && (
                    <ActivityIndicator size="large" color="#0000ff" />
                  )}
                  <Image
                    source={{ uri: `https://picsum.photos/id/${selectedImage.id}/800/800` }}
                    style={[styles.fullImage, imageLoading ? { display: 'none' } : {}]}
                    resizeMode="contain"
                    onLoadStart={() => setImageLoading(true)}
                    onLoadEnd={() => setImageLoading(false)}
                  />
                </View>
                <Text style={styles.authorText}>Author: {selectedImage.author}</Text>
              </>
            )}
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => toggleModal()}>
              <Icon name="close" size={36} color="#000" />
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </PhotoModalContext.Provider>
  );
};

export const usePhotoModal = () => {
  const context = useContext(PhotoModalContext);
  if (context === undefined) {
    throw new Error('usePhotoModal must be used within a PhotoModalProvider');
  }
  return context;
};

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    paddingHorizontal: 20,
    paddingVertical: 80,
  },
  modalView: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
    flex: 1,
    elevation: 5,
  },
  imageView: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  fullImage: {
    width: Dimensions.get('window').width * 0.8,
    height: Dimensions.get('window').height * 0.7,
  },
  closeButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    padding: 10,
  },
  authorText: {
    marginTop: 10,
    fontSize: 16,
    fontWeight: 'bold',
  },
});
