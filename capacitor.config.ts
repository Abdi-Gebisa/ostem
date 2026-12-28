import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  // Keep this ID unchanged so future updates install over the same OSTEM app.
  appId: 'com.abdige.ostem',
  appName: 'OSTEM',
  // The complete HTML/CSS/JS app is bundled from www for offline use.
  webDir: 'www',
  bundledWebRuntime: false,
  android: {
    allowMixedContent: false
  }
};

export default config;
