import { Photo } from './Photo';

export type PhotoModalContextType = {
  toggleModal: (photos?: Photo[], initialIndex?: number) => void;
};
