import { Photo } from '@types/Photo';

export interface PhotoListItemProps {
  item: Photo;
  imageSize: number;
  onPress: () => void;
}