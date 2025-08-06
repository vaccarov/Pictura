import { Dimensions } from 'react-native';

export const screenWidth: number = Dimensions.get('window').width;
export const screenHeight: number = Dimensions.get('window').height;

// PhotoModalContext related dimensions
export const modalHorizontalPadding: number = 25;
export const modalHorizontalMargin: number = 20;
export const imageContainerWidth: number = screenWidth - (2 * modalHorizontalMargin) - (2 * modalHorizontalPadding);
export const modalImageHeight: number = screenHeight * 0.7;

// PhotoList related dimensions
export const imageSize: number = screenWidth / 3;
