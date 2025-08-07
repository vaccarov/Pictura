import WelcomeModal from '@components/WelcomeModal';
import { HAS_LAUNCHED_KEY } from '@constants/Constants';
import { PhotoModalProvider } from '@context/PhotoModalContext';
import { SnackbarProvider, useSnackbar } from '@context/SnackbarContext';
import AsyncStorage from '@react-native-async-storage/async-storage';
import HomeScreen from '@screens/HomeScreen';
import React, { useEffect, useState } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Provider as PaperProvider } from 'react-native-paper';
import { initializeApiErrorHandling } from './api/unsplashClient';
import './i18n/i18n';

const AppContent: React.FC = () => {
  const { showSnackbar } = useSnackbar();
  const [apiInitialized, setApiInitialized] = useState<boolean>(false);
  const [showWelcomeModal, setShowWelcomeModal] = useState<boolean>(false);

  useEffect(() => {
    initializeApiErrorHandling(showSnackbar);
    setApiInitialized(true);
    checkFirstLaunch();
  }, [showSnackbar]);

  const checkFirstLaunch = async () => {
    const hasLaunched: string | null = await AsyncStorage.getItem(HAS_LAUNCHED_KEY);
    if (!hasLaunched) {
      setShowWelcomeModal(true);
      await AsyncStorage.setItem(HAS_LAUNCHED_KEY, 'true');
    }
  };

  return (
    <PhotoModalProvider>
      {apiInitialized ? <HomeScreen /> : null}
      <WelcomeModal visible={showWelcomeModal} onClose={() => setShowWelcomeModal(false)} />
    </PhotoModalProvider>
  );
};

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <PaperProvider>
        <SnackbarProvider>
          <AppContent />
        </SnackbarProvider>
      </PaperProvider>
    </GestureHandlerRootView>
  );
}
