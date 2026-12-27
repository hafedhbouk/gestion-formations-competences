import config from './playwright.config.ts';

export default {
  ...config,
  testMatch: ['demos/*.demo.ts', 'corriges/**/*.corrige.ts'],
};
