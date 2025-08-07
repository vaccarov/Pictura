import { getPhotos } from '@api/photos';
import PhotoList from '@components/PhotoList';
import { INITIAL_COLOR_TERM, INITIAL_COLUMNS, INITIAL_SEARCH_TERM, MAX_COLUMNS, MIN_COLUMNS, SCREEN_WIDTH, UNSPLASH_COLORS } from '@constants/Constants';
import { Photo } from '@types/Photo';
import { UnsplashSearchResponse } from '@types/Unsplash';
import { AxiosResponse } from 'axios';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { Gesture, GestureDetector, GestureUpdateEvent, PinchGestureHandlerEventPayload } from 'react-native-gesture-handler';
import { Button, FAB, RadioButton, TextInput } from 'react-native-paper';
import { runOnJS, SharedValue, useSharedValue } from 'react-native-reanimated';

const HomeScreen: React.FC = () => {
  const { t } = useTranslation();
  const [loading, setLoading] = useState<boolean>(false);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [page, setPage] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState<string>(INITIAL_SEARCH_TERM);
  const [searchColor, setSearchColor] = useState<string>(INITIAL_COLOR_TERM);
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [showColorOptions, setShowColorOptions] = useState<boolean>(false);
  const [numColumns, setNumColumns] = useState<number>(INITIAL_COLUMNS);
  const scale: SharedValue<number> = useSharedValue(1);
  const savedScale: SharedValue<number> = useSharedValue(1);

  useEffect(() => {
    fetchPhotos(1);
  }, []);

  const fetchPhotos = async (pageToFetch?: number, query?: string, color?: string): Promise<void> => {
    if (loading) return;
    setLoading(true);
    try {
      const currentPage: number = pageToFetch || page;
      const currentQuery: string = query || searchQuery;
      const currentColor: string | undefined = color || searchColor;
      const response: AxiosResponse<UnsplashSearchResponse> = await getPhotos(currentPage, currentQuery, currentColor);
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
    setPhotos([]);
    setPage(1);
    fetchPhotos(1);
    setModalVisible(false);
    setShowColorOptions(false);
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

  const getColorBackground = (color: string) => ({ backgroundColor: color });

  return (
    <GestureDetector gesture={pinchGesture}>
      <View style={styles.container}>
        <PhotoList
          imageSize={SCREEN_WIDTH / numColumns}
          numColumns={numColumns}
          photos={photos}
          onEndReached={handleLoadMore}
          loading={loading} />
        <FAB
          style={styles.fab}
          icon="plus"
          onPress={() => setModalVisible(true)} />
        <Modal
          animationType="slide"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => setModalVisible(false)}
          statusBarTranslucent={true} >
          <Pressable style={styles.modalContainer} onPress={() => setModalVisible(false)}>
            <View style={styles.modalContent} onStartShouldSetResponder={() => true} onResponderRelease={(e) => e.stopPropagation()}>
              {showColorOptions ? (
                <>
                  <RadioButton.Group onValueChange={newValue => setSearchColor(newValue)} value={searchColor}>
                    {UNSPLASH_COLORS.map((colorOption) => (
                      <Pressable
                        key={colorOption.value}
                        onPress={() => setSearchColor(colorOption.value)}
                        style={styles.radioItemContainer} >
                        <RadioButton value={colorOption.value} />
                        <View style={[styles.colorSwatch, getColorBackground(colorOption.value)]} />
                        <Text>{t(colorOption.labelKey)}</Text>
                      </Pressable>
                    ))}
                  </RadioButton.Group>
                  <Button mode="contained" onPress={() => setShowColorOptions(false)}>{t('welcomeModal.button')}</Button>
                </>
              ) : (
                <>
                  <TextInput
                    label={t('homeScreen.searchPlaceholder')}
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                    mode="outlined" />
                  <Button mode="outlined" onPress={() => setShowColorOptions(true)}>
                    {t('homeScreen.colorPlaceholder')}: {t(`color.${UNSPLASH_COLORS.find(c => c.value === searchColor)?.labelKey.split('.')[1] || 'none'}`)}
                  </Button>
                  <Button mode="contained" onPress={handleSearch}>{t('homeScreen.searchButton')}</Button>
                </>
              )}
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
  radioItemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  colorSwatch: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    marginRight: 10,
  },
});

export default HomeScreen;