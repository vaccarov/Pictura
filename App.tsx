import { PhotoModalProvider } from '@context/PhotoModalContext';
import { SnackbarProvider, useSnackbar } from '@context/SnackbarContext';
import HomeScreen from '@screens/HomeScreen';
import React, { useEffect, useState } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Provider as PaperProvider } from 'react-native-paper';
import { initializeApiErrorHandling } from './api/unsplashClient';

const AppContent: React.FC = () => {
  const { showSnackbar } = useSnackbar();
  const [apiInitialized, setApiInitialized] = useState(false);

  useEffect(() => {
    initializeApiErrorHandling(showSnackbar);
    setApiInitialized(true);
  }, [showSnackbar]);

  return (
    <PhotoModalProvider>
      {apiInitialized ? <HomeScreen /> : null}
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
