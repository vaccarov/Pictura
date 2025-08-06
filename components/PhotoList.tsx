
import { imageSize } from '@constants/Layout';
import { usePhotoModal } from '@context/PhotoModalContext';
import { Photo } from '@types/Photo';
import { PhotoListProps } from '@types/PhotoListProps';
import { Image } from 'expo-image';
import React from 'react';
import { ActivityIndicator, FlatList, TouchableOpacity } from 'react-native';

const PhotoList: React.FC<PhotoListProps> = ({ photos, onEndReached, loading }) => {
  const { toggleModal } = usePhotoModal();
  const renderItem = ({ item, index }: { item: Photo, index: number }): React.ReactElement => (
    <TouchableOpacity onPress={() => toggleModal(photos, index)}>
      <Image
        source={{ uri: item.urls.small }}
        style={{
          width: imageSize,
          height: imageSize,
        }}
        contentFit="cover"
        cachePolicy="memory-disk"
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
