import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'id.pamona.tkd052',
  appName: 'Pamona TKD052',
  webDir: 'www',
  server: {
    androidScheme: 'https',
    // Uncomment below to load live URL instead of bundled HTML:
    // url: 'https://s.id/Pamona_TKD052',
    // cleartext: true
  },
  android: {
    buildOptions: {
      releaseType: 'APK'
    }
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2500,
      backgroundColor: '#1a3a5c',
      showSpinner: false,
      androidSplashResourceName: 'splash',
      splashFullScreen: true,
      splashImmersive: true
    },
    PushNotifications: {
      presentationOptions: ['badge', 'sound', 'alert']
    }
  }
};

export default config;
