import { UNSPLASH_ACCESS_KEY } from '@env';
import axios from 'axios';

const unsplashClient = axios.create({
  baseURL: 'https://api.unsplash.com',
  headers: {
    Authorization: `Client-ID ${UNSPLASH_ACCESS_KEY}`,
  },
});

export const getPhotos = (page = 1, query = 'vegetables') => {
  return unsplashClient.get('/search/photos', {
    params: {
      query,
      page,
      per_page: 4,
    },
  });
};