import { Dimensions } from 'react-native';

/*** Values ***/
export const INITIAL_SEARCH_TERM: string = 'vegetables';
export const INITIAL_COLOR_TERM: string = '';
export const TOTAL_COLORS: number = 16777215;
export const HAS_LAUNCHED_KEY = 'firstTimeHelper';

export const UNSPLASH_COLORS = [
  { value: '', labelKey: 'color.none' },
  { value: 'black_and_white', labelKey: 'color.blackAndWhite' },
  { value: 'black', labelKey: 'color.black' },
  { value: 'white', labelKey: 'color.white' },
  { value: 'yellow', labelKey: 'color.yellow' },
  { value: 'orange', labelKey: 'color.orange' },
  { value: 'red', labelKey: 'color.red' },
  { value: 'purple', labelKey: 'color.purple' },
  { value: 'magenta', labelKey: 'color.magenta' },
  { value: 'green', labelKey: 'color.green' },
  { value: 'teal', labelKey: 'color.teal' },
  { value: 'blue', labelKey: 'color.blue' },
];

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
