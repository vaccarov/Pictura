import { UNSPLASH_ACCESS_KEY } from '@env';
import axios, { AxiosError } from 'axios';

export const unsplashClient = axios.create({
  baseURL: 'https://api.unsplash.com',
  headers: {
    Authorization: `Client-ID ${UNSPLASH_ACCESS_KEY}`,
  },
});

export const initializeApiErrorHandling = (showSnackbar: (message: string) => void) => {
  unsplashClient.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => {
      if (error.response) {
        const status: number = error.response.status;
        switch (status) {
          case 400: showSnackbar('Erreur 400: Requête invalide. Veuillez vérifier votre recherche.'); break;
          case 401: showSnackbar('Erreur 401: Non autorisé. Vérifiez votre clé API Unsplash.'); break;
          case 403: showSnackbar('Erreur 403: Accès refusé. Limite de requêtes atteinte ou clé API invalide.'); break;
          default: showSnackbar(`Erreur ${status}: Une erreur est survenue.`);
        }
      } else {
        showSnackbar('Erreur réseau: Impossible de se connecter au serveur.');
      }
      return Promise.reject(error);
    }
  );
};

