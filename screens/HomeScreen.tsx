import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Dimensions } from 'react-native';
import PhotoList from '@components/PhotoList';
import { Photo } from '@types/Photo';
import { getPhotos } from '@api/photos';

const HomeScreen: React.FC = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [page, setPage] = useState<number>(1);
  const imageSize: number = Dimensions.get('window').width / 3;
  
  const fetchPhotos = async (): Promise<void> => {
    if (loading) return;
    setLoading(true);
    try {
      const response = await getPhotos(page);
      setPhotos((prevPhotos) => [...prevPhotos, ...response.data]);
      setPage((prevPage) => prevPage + 1);
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchPhotos();
  }, []);

  return (
    <View style={styles.container}>
      <PhotoList
        imageSize={imageSize}
        photos={photos}
        onEndReached={fetchPhotos}
        loading={loading}
      />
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
