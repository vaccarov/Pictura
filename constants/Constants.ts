import { Dimensions } from 'react-native';

/*** Values ***/
export const INITIAL_SEARCH_TERM: string = 'vegetables';
export const TOTAL_COLORS: number = 16777215;
export const HAS_LAUNCHED_KEY = 'firstTimeHelper';

/*** Layout ***/
export const SCREEN_WIDTH: number = Dimensions.get('window').width;
export const SCREEN_HEIGHT: number = Dimensions.get('window').height;

// HomeScreen
export const INITIAL_COLUMNS: number = 2;
export const MIN_COLUMNS: number = 1;
export const MAX_COLUMNS: number = 4;

// PhotoModalContext related dimensions
export const HORIZONTAL_PADDING: number = 25;
export const HORIZONTAL_MARGIN: number = 20;
export const IMAGE_CONTAINER_WIDTH: number = SCREEN_WIDTH - (2 * HORIZONTAL_MARGIN) - (2 * HORIZONTAL_PADDING);
export const IMAGE_HEIGHT: number = SCREEN_HEIGHT * 0.7;
