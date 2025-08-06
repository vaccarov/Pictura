import { PhotoModalProvider } from '@context/PhotoModalContext';
import HomeScreen from '@screens/HomeScreen';
import { Provider as PaperProvider } from 'react-native-paper';

export default function App() {
  return (
    <PaperProvider>
      <PhotoModalProvider>
        <HomeScreen></HomeScreen>
      </PhotoModalProvider>
    </PaperProvider>
  );
}
