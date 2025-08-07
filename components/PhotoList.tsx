
import { usePhotoModal } from '@context/PhotoModalContext';
import { Photo } from '@types/Photo';
import { PhotoListProps } from '@types/PhotoListProps';
import React, { useState } from 'react';
import { ActivityIndicator, FlatList } from 'react-native';
import PhotoListItem from './PhotoListItem';

const PhotoList: React.FC<PhotoListProps> = ({ imageSize, photos, onEndReached, loading, numColumns }) => {
  const { toggleModal } = usePhotoModal();
  const [callOnScrollEnd, setCallOnScrollEnd] = useState<boolean>(false);

  const renderItem = ({ item, index }: { item: Photo, index: number }): React.ReactElement => (
    <PhotoListItem
      item={item}
      imageSize={imageSize}
      onPress={() => toggleModal(photos, index)}
    />
  );

  return (
    <FlatList
      key={numColumns.toString()}
      data={photos}
      renderItem={renderItem}
      keyExtractor={(item: Photo) => item.id}
      numColumns={numColumns}
      onEndReached={() => setCallOnScrollEnd(true)}
      onMomentumScrollEnd={() => {
        callOnScrollEnd && onEndReached();
        setCallOnScrollEnd(false);
      }}
      onEndReachedThreshold={0.5}
      ListFooterComponent={<ActivityIndicator size="large" color="#0000ff" />}
    />
  );
};

export default PhotoList;
