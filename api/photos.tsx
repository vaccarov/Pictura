import { UnsplashSearchResponse } from '@types/Unsplash';
import { AxiosResponse } from 'axios';
import { unsplashClient } from './unsplashClient';

export const getPhotos = async (page: number = 1, query: string = 'vegetables'): Promise<AxiosResponse<UnsplashSearchResponse>> => {
  return unsplashClient.get<UnsplashSearchResponse>('/search/photos', {
    params: {
      query,
      page,
      per_page: 11, // 21 without limitation
    },
  });
};