import { getPhotos } from '@api/photos';
import PhotoList from '@components/PhotoList';
import { INITIAL_COLUMNS, INITIAL_SEARCH_TERM, MAX_COLUMNS, MIN_COLUMNS, SCREEN_WIDTH } from '@constants/Constants';
import { Photo } from '@types/Photo';
import { UnsplashSearchResponse } from '@types/Unsplash';
import { AxiosResponse } from 'axios';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import { Gesture, GestureDetector, GestureUpdateEvent, PinchGestureHandlerEventPayload } from 'react-native-gesture-handler';
import { Button, FAB, TextInput } from 'react-native-paper';
import { runOnJS, SharedValue, useSharedValue } from 'react-native-reanimated';

const HomeScreen: React.FC = () => {
  const { t } = useTranslation();
  const [loading, setLoading] = useState<boolean>(false);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [page, setPage] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState<string>(INITIAL_SEARCH_TERM);
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [numColumns, setNumColumns] = useState<number>(INITIAL_COLUMNS);
  const scale: SharedValue<number> = useSharedValue(1);
  const savedScale: SharedValue<number> = useSharedValue(1);

  useEffect(() => {
    fetchPhotos();
  }, []);

  const fetchPhotos = async (pageToFetch?: number): Promise<void> => {
    if (loading) return;
    setLoading(true);
    try {
      const currentPage: number = pageToFetch || page;
      const response: AxiosResponse<UnsplashSearchResponse> = await getPhotos(currentPage, searchQuery);
      if (pageToFetch === 1) {
        setPhotos(response.data.results);
      } else {
        setPhotos((prevPhotos: Photo[]) => [...prevPhotos, ...response.data.results]);
      }
      setPage((prevPage: number) => prevPage + 1);
    } catch (error) {
      console.log(error);
    }
    setLoading(false);
  }

  const handleLoadMore = () => {
    if (!loading) {
      setPage((prevPage: number) => {
        const nextPage: number = prevPage + 1;
        fetchPhotos(nextPage);
        return nextPage;
      });
    }
  }

  const handleSearch = (): void => {
    setPage(1);
    fetchPhotos(1);
    setModalVisible(false);
  };

  const pinchGesture = Gesture.Pinch()
    .onUpdate((event: GestureUpdateEvent<PinchGestureHandlerEventPayload>) => {
      scale.value = savedScale.value * event.scale;
      // Ensure the column number is between MIN_COLUMNS and MAX_COLUMNS
      const newColumns: number = Math.round(
        Math.max(MIN_COLUMNS, Math.min(MAX_COLUMNS, INITIAL_COLUMNS / scale.value))
      );
      runOnJS(setNumColumns)(newColumns);
    })
    .onEnd(() => savedScale.value = scale.value);

  return (
    <GestureDetector gesture={pinchGesture}>
      <View style={styles.container}>
        <PhotoList
          imageSize={SCREEN_WIDTH / numColumns}
          numColumns={numColumns}
          photos={photos}
          onEndReached={handleLoadMore}
          loading={loading}
        />
        <FAB
          style={styles.fab}
          icon="plus"
          onPress={() => setModalVisible(true)}
        />
        <Modal
          animationType="slide"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => setModalVisible(false)}
          statusBarTranslucent={true}
        >
          <Pressable style={styles.modalContainer} onPress={() => setModalVisible(false)}>
            <View style={styles.modalContent} onStartShouldSetResponder={() => true} onResponderRelease={(e) => e.stopPropagation()}>
              <TextInput
                label={t('homeScreen.searchPlaceholder')}
                value={searchQuery}
                onChangeText={setSearchQuery}
                mode="outlined"
              />
              <Button mode="contained" onPress={handleSearch}>{t('homeScreen.searchButton')}</Button>
            </View>
          </Pressable>
        </Modal>
      </View>
    </GestureDetector>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 80
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    gap: 20,
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    width: '80%',
  },
});

export default HomeScreen;