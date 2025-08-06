
import { usePhotoModal } from '@context/PhotoModalContext';
import { Photo } from '@types/Photo';
import { PhotoListProps } from '@types/PhotoListProps';
import React from 'react';
import { ActivityIndicator, FlatList, Image, TouchableOpacity } from 'react-native';

const PhotoList: React.FC<PhotoListProps> = ({ imageSize, photos, onEndReached, loading }) => {
  const { toggleModal } = usePhotoModal();
  const renderItem = ({ item }: { item: Photo }) => (
    <TouchableOpacity onPress={() => toggleModal(item)}>
      <Image
        source={{ uri: `https://picsum.photos/id/${item.id}/400/400` }} 
        style={{
          width: imageSize,
          height: imageSize,
        }} 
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

export default PhotoList;
