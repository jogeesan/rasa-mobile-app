import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Feather } from '@expo/vector-icons';
import { Pressable } from 'react-native';
import { clearSession } from '../../features/auth/authSession';
import { RecipeDetailsScreen } from '../../features/recipes/screens/RecipeDetailsScreen';
import { HomeScreen } from '../../features/recipes/screens/HomeScreen';
import { FavouritesScreen } from '../../features/favourites/screens/FavouritesScreen';
import { useAppDispatch } from '../hooks';
import { HomeStackParamList, MainTabParamList } from './types';
import { colors } from '../../theme/tokens';

const Tab = createBottomTabNavigator<MainTabParamList>();
const HomeStack = createNativeStackNavigator<HomeStackParamList>();

function DiscoverStack() {
  const dispatch = useAppDispatch();

  return (
    <HomeStack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: colors.text,
        headerTitleStyle: { fontWeight: '700' },
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <HomeStack.Screen
        component={HomeScreen}
        name="Home"
        options={{
          title: 'Rasa',
          headerRight: () => (
            <Pressable
              accessibilityLabel="Log out"
              accessibilityRole="button"
              onPress={() => void clearSession(dispatch)}
              style={{ minHeight: 48, minWidth: 48, alignItems: 'flex-end', justifyContent: 'center' }}
            >
              <Feather color={colors.text} name="log-out" size={21} />
            </Pressable>
          ),
        }}
      />
      <HomeStack.Screen component={RecipeDetailsScreen} name="RecipeDetails" options={{ title: 'Recipe' }} />
    </HomeStack.Navigator>
  );
}

export function MainNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: { backgroundColor: colors.surface, minHeight: 62, paddingTop: 6, paddingBottom: 6 },
        tabBarIcon: ({ color, size }) => (
          <Feather name={route.name === 'Discover' ? 'compass' : 'heart'} color={color} size={size} />
        ),
      })}
    >
      <Tab.Screen component={DiscoverStack} name="Discover" options={{ title: 'Home' }} />
      <Tab.Screen component={FavouritesScreen} name="Favourites" options={{ title: 'Favourites' }} />
    </Tab.Navigator>
  );
}
