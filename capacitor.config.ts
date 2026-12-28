import type { CapacitorConfig } from '@capacitor/cli';
const config: CapacitorConfig = {
  appId: 'net.coconut9237.lotus277',
  appName: 'SATELLITE',
  webDir: 'www',
  bundledWebRuntime: false,
  ios: {
    deploymentTarget: '15.0',
    contentInset: 'automatic',
    preferredContentMode: 'mobile'
  }
};
export default config;
