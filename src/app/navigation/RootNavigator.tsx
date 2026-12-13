import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAppSelector } from '../hooks';
import { AuthNavigator } from './authNavigator';
import { MainNavigator } from './mainNavigator';
import { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  const user = useAppSelector((state) => state.auth.user);

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {user ? (
        <Stack.Screen component={MainNavigator} name="Main" />
      ) : (
        <Stack.Screen component={AuthNavigator} name="Auth" />
      )}
    </Stack.Navigator>
  );
}
