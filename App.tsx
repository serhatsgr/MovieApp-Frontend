import React, { useEffect, useState, useCallback } from 'react';
import { View } from 'react-native';
import { Provider } from 'react-redux';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import NetInfo from '@react-native-community/netinfo';
import * as SecureStore from 'expo-secure-store';
import Toast from 'react-native-toast-message';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';

import { store } from './src/store/store';
import RootNavigator from './src/navigation/RootNavigator';

import { rateMovie, restoreQueue } from './src/store/slices/ratingsSlice';
import { loadUserFromStorage } from './src/store/slices/authSlice';

import CustomSplashScreen from './src/screens/SplashScreen';

SplashScreen.preventAutoHideAsync();

export default function App() {
  const [appIsReady, setAppIsReady] = useState(false);

  useEffect(() => {
    const prepare = async () => {
      try {
        await store.dispatch(loadUserFromStorage());

        const savedQueue = await SecureStore.getItemAsync('offline_ratings_queue');
        if (savedQueue) {
          const queue = JSON.parse(savedQueue);
          store.dispatch(restoreQueue(queue));
          console.log("Offline kuyruğu yüklendi:", queue.length, "öğe");
        }

        new Promise(resolve => setTimeout(resolve, 3000))

      } catch (e) {
        console.warn(e);
      } finally {
        setAppIsReady(true);
        await SplashScreen.hideAsync();
      }
    };

    prepare();

    const unsubscribe = NetInfo.addEventListener(state => {
      if (state.isConnected && state.isInternetReachable) {
        const { pendingRatings } = store.getState().ratings;
        
        if (pendingRatings.length > 0) {
          console.log("İnternet geldi, kuyruk işleniyor...");
          pendingRatings.forEach(rating => {
            store.dispatch(rateMovie({ filmId: rating.filmId, score: rating.score }));
          });
        }
      }
    });

    return () => unsubscribe();
  }, []);

  if (!appIsReady) {
    return <CustomSplashScreen />;
  }

  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <StatusBar style="light" />
        <RootNavigator />
        <Toast/> 
      </SafeAreaProvider>
    </Provider>
  );
}