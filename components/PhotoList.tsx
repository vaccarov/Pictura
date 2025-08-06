
import { Photo } from '@types/Photo';
import { PhotoListProps } from '@types/PhotoListProps';
import React from 'react';
import { ActivityIndicator, Dimensions, FlatList, Image, StyleSheet, TouchableOpacity } from 'react-native';

const PhotoList: React.FC<PhotoListProps> = ({ photos, onEndReached, loading }) => {
  const renderItem = ({ item }: { item: Photo }) => (
    <TouchableOpacity onPress={() => console.log('later open popup here')}>
      <Image
        source={{ uri: `https://picsum.photos/id/${item.id}/400/400` }} 
        style={styles.image} 
      />
    </TouchableOpacity>
  );

  const renderFooter = (): React.ReactElement | null => {
    if (!loading) return null;
    return <ActivityIndicator style={{ marginVertical: 20 }} />;
  };

  return (
    <FlatList
      data={photos}
      renderItem={renderItem}
      keyExtractor={(item: Photo) => item.id}
      numColumns={3}
      onEndReached={onEndReached}
      onEndReachedThreshold={0.5}
      ListFooterComponent={renderFooter}
    />
  );
};

const imageSize: number = Dimensions.get('window').width / 3;

const styles = StyleSheet.create({
  image: {
    width: imageSize,
    height: imageSize,
  },
});

export default PhotoList;
