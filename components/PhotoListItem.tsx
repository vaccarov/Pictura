import { TOTAL_COLORS } from '@constants/Constants';
import { PhotoListItemProps } from '@types/PhotoListItemProps';
import { Image } from 'expo-image';
import React, { useEffect, useState } from 'react';
import { TouchableOpacity } from 'react-native';

const PhotoListItem: React.FC<PhotoListItemProps> = ({ item, imageSize, onPress }) => {
  const [placeholderColor, setPlaceholderColor] = useState<string>('');

  useEffect(() => {
    const randomColor: string = `#${Math.floor(Math.random() * TOTAL_COLORS).toString(16)}`;
    setPlaceholderColor(randomColor);
  }, []);

  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        width: imageSize,
        height: imageSize,
        backgroundColor: placeholderColor
      }}>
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
};

export default PhotoListItem;
