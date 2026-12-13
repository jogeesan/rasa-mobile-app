import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { useNetInfo } from '@react-native-community/netinfo';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState, store } from './src/app/store';
import { RootNavigator } from './src/app/navigation/RootNavigator';
import { setOnline } from './src/app/network/networkSlice';
import { hydrateSession } from './src/features/auth/authSession';
import { hydrateLocalData } from './src/features/favourites/localData';
import { colors } from './src/theme/tokens';

function AppContent() {
  const dispatch = useDispatch<AppDispatch>();
  const network = useNetInfo();
  const sessionHydrated = useSelector((state: RootState) => state.auth.hydrated);
  const localDataHydrated = useSelector((state: RootState) => state.localData.hydrated);

  useEffect(() => {
    void dispatch(hydrateSession());
    void dispatch(hydrateLocalData());
  }, [dispatch]);

  useEffect(() => {
    const isOnline = network.isConnected !== false && network.isInternetReachable !== false;
    dispatch(setOnline(isOnline));
  }, [dispatch, network.isConnected, network.isInternetReachable]);

  if (!sessionHydrated || !localDataHydrated) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator color={colors.primary} size="large" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <StatusBar style="dark" />
      <RootNavigator />
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <AppContent />
      </SafeAreaProvider>
    </Provider>
  );
}

const styles = StyleSheet.create({
  loading: {
    alignItems: 'center',
    backgroundColor: colors.background,
    flex: 1,
    justifyContent: 'center',
  },
});
