import { Photo } from '@types/Photo';

export interface PhotoListProps {
  photos: Photo[];
  onEndReached: () => void;
  loading: boolean;
}
