export interface UnsplashPhoto {
  id: string;
  alt_description: string;
  urls: {
    regular: string;
    small: string;
  };
  user: {
    name: string;
  };
}

export interface UnsplashSearchResponse {
  results: UnsplashPhoto[];
  total: number;
  total_pages: number;
}
