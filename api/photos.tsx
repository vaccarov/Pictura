import axios from 'axios';

const picsumClient = axios.create({
  baseURL: 'https://picsum.photos/v2',
});

export const getPhotos = (page = 1) => {
  return picsumClient.get('/list', {
    params: {
      page,
      limit: 20,
    },
  });
};
