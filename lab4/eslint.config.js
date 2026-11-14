// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ['dist/*'],
  },
  {
    // react-native-reanimated shared values are designed to be mutated (`.value = ...`)
    // and react-native-gesture-handler callbacks rely on refs; the React Compiler
    // lint rules produce false positives for these APIs.
    files: ['src/components/game-orb.jsx'],
    rules: {
      'react-hooks/refs': 'off',
      'react-hooks/immutability': 'off',
    },
  },
]);
