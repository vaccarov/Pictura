module.exports = function(api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      [
        'module:react-native-dotenv',
        {
          moduleName: '@env',
          path: '.env',
        },
      ],
      [
        'module-resolver',
        {
          root: ['./'],
          alias: {
            '@api': './api',
            '@constants': './constants',
            '@context': './context',
            '@types': './types',
            '@components': './components',
            '@screens': './screens',
            '@navigation': './navigation',
          },
        },
      ],
    'react-native-reanimated/plugin',
    ],
  };
};
