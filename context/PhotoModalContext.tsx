import { HORIZONTAL_MARGIN, HORIZONTAL_PADDING, IMAGE_CONTAINER_WIDTH, IMAGE_HEIGHT } from '@constants/Constants';
import { Photo } from '@types/Photo';
import { PhotoModalContextType } from '@types/PhotoModalContextType';
import { Image } from 'expo-image';
import React, { createContext, ReactNode, useContext, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, Modal, StyleSheet, Text, TouchableOpacity, View, ViewToken } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const PhotoModalContext = createContext<PhotoModalContextType | undefined>(undefined);

export const PhotoModalProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { t } = useTranslation();
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [allPhotos, setAllPhotos] = useState<Photo[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  const toggleModal = (photos: Photo[] = [], initialIndex: number = 0): void => {
    setAllPhotos(photos);
    setCurrentIndex(initialIndex);
    setModalVisible(photos.length > 0);
  };

  const onViewableItemsChanged = useRef(({
    viewableItems
  }: { viewableItems: ViewToken[] }) => {
    if (viewableItems.length > 0) {
      setCurrentIndex(viewableItems[0].index || 0);
    }
  });

  const viewabilityConfig = useRef<{ itemVisiblePercentThreshold: number }>({
    itemVisiblePercentThreshold: 50
  });

  const renderPhotoItem = ({ item }: { item: Photo }): React.ReactElement => (
    <View style={styles.fullImageContainer}>
      <Image
        source={[item.urls.small, item.urls.regular]}
        style={styles.fullImage}
        contentFit="contain"
        transition={1000}
        cachePolicy="memory-disk"
      />
      <Text style={styles.authorText}>{t('photoModal.author')}: {item.user.name}</Text>
    </View>
  );

  return (
    <PhotoModalContext.Provider value={{ toggleModal }}>
      {children}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => toggleModal()}
        statusBarTranslucent={true}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <FlatList
              data={allPhotos}
              renderItem={renderPhotoItem}
              keyExtractor={(item: Photo) => item.id}
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              onViewableItemsChanged={onViewableItemsChanged.current}
              viewabilityConfig={viewabilityConfig.current}
              initialScrollIndex={currentIndex}
              getItemLayout={(_data: any, index: number) => ({
                length: IMAGE_CONTAINER_WIDTH,
                offset: IMAGE_CONTAINER_WIDTH * index,
                index,
              })}
            />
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
  },
  modalView: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: HORIZONTAL_PADDING,
    alignItems: 'center',
    flex: 1,
    elevation: 5,
    marginHorizontal: HORIZONTAL_MARGIN,
    marginVertical: 80
  },
  fullImageContainer: {
    width: IMAGE_CONTAINER_WIDTH,
    height: IMAGE_HEIGHT,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fullImage: {
    width: '100%',
    height: '100%',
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
