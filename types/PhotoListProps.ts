import { Photo } from '@types/Photo';

export interface PhotoListProps {
  imageSize: number;
  photos: Photo[];
  onEndReached: () => void;
  loading: boolean;
  numColumns: number;
}
