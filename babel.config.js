module.exports = function(api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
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
    ],
  };
};
