import { getPhotos } from '@api/photos';
import PhotoList from '@components/PhotoList';
import { Photo } from '@types/Photo';
import React, { useEffect, useState } from 'react';
import { Button, Dimensions, Modal, StyleSheet, TextInput, View } from 'react-native';
import { FAB } from 'react-native-paper';

const HomeScreen: React.FC = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [page, setPage] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const imageSize: number = Dimensions.get('window').width / 3;
  
  const fetchPhotos = async (query: string = '', reset: boolean = false): Promise<void> => {
    if (loading) return;
    setLoading(true);
    try {
      const currentPage = reset ? 1 : page;
      const response = await getPhotos(currentPage, query);
      if (reset) {
        setPhotos(response.data.results);
      } else {
        setPhotos((prevPhotos) => [...prevPhotos, ...response.data.results]);
      }
      setPage((prevPage) => prevPage + 1);
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchPhotos('vegetables', true);
  }, []);

  const handleSearch = () => {
    fetchPhotos(searchQuery, true);
    setModalVisible(false);
  };

  return (
    <View style={styles.container}>
      <PhotoList
        imageSize={imageSize}
        photos={photos}
        onEndReached={() => {}}
        // onEndReached={() => fetchPhotos(searchQuery, false)}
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
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <TextInput
              style={styles.input}
              placeholder="Search for photos..."
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            <Button title="Search" onPress={handleSearch} />
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  fab: {
    position: 'absolute',
    // margin: 16,
    right: 20,
    bottom: 40,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    width: '80%',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
});

export default HomeScreen;
