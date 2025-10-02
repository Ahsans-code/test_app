/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { useState, useEffect } from 'react';
import { StyleSheet } from 'react-native';
import { store, persistor } from './src/core/store/store';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import Toast from 'react-native-toast-message';
import RootNavigator from './src/navigation';
import SplashScreen from './src/screens/SplashScreen';
import { PaperProvider } from 'react-native-paper';
import useNetworkStatus from './src/hooks/useNetworkStatus';
import { showError, showSuccess } from './src/components/Toast';
import './global.css';

function App() {
  const [isAppReady, setIsAppReady] = useState(false);
  const isConnected = useNetworkStatus();

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsAppReady(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isConnected !== null) {
      if (isConnected) {
        showSuccess('Internet Connected', 'You are back online!');
      } else {
        showError('No Internet Connection', 'You are offline. Check your connection.');
      }
      console.log(`Device is ${isConnected ? 'Connected' : 'not connected'}`);
    }
  }, [isConnected]);

  return (
    <PaperProvider>
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          {!isAppReady ? <SplashScreen onAnimationEnd={() => setIsAppReady(true)} /> : (
            <>
              <RootNavigator />
              <Toast />
            </>
          )}
        </PersistGate>
      </Provider>
    </PaperProvider>
  )
}

const styles = StyleSheet.create({})

export default App
