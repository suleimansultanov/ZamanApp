import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/theme';
import { useLanguage } from '../i18n/LanguageContext';
import LanguageSwitcher from '../components/LanguageSwitcher';

import HomeScreen from '../screens/HomeScreen';
import ServicesScreen from '../screens/ServicesScreen';
import NewsScreen from '../screens/NewsScreen';
import PostDetailScreen from '../screens/PostDetailScreen';
import AboutScreen from '../screens/AboutScreen';
import GeneralInfoScreen from '../screens/GeneralInfoScreen';
import ContactsScreen from '../screens/ContactsScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const screenOptions = {
  headerStyle: {
    backgroundColor: COLORS.primary,
    shadowColor: 'transparent',
    elevation: 0,
  },
  headerTintColor: COLORS.white,
  headerTitleStyle: {
    fontWeight: '600',
    fontSize: 17,
  },
  headerRight: () => <LanguageSwitcher />,
  headerRightContainerStyle: { paddingRight: 12 },
};

function NewsStack() {
  const { t } = useLanguage();
  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen name="NewsList" component={NewsScreen} options={{ title: t('news') }} />
      <Stack.Screen
        name="PostDetail"
        component={PostDetailScreen}
        options={({ route }) => ({ title: '' })}
      />
    </Stack.Navigator>
  );
}

function HomeStack() {
  const { t } = useLanguage();
  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen
        name="HomeMain"
        component={HomeScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
  const { t } = useLanguage();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        ...screenOptions,
        tabBarIcon: ({ focused, color, size }) => {
          const icons = {
            HomeTab: focused ? 'home' : 'home-outline',
            ServicesTab: focused ? 'briefcase' : 'briefcase-outline',
            InfoTab: focused ? 'information-circle' : 'information-circle-outline',
            NewsTab: focused ? 'newspaper' : 'newspaper-outline',
            ContactsTab: focused ? 'call' : 'call-outline',
          };
          return <Ionicons name={icons[route.name]} size={22} color={color} />;
        },
        tabBarActiveTintColor: COLORS.accent,
        tabBarInactiveTintColor: COLORS.grayMedium,
        tabBarStyle: {
          backgroundColor: COLORS.white,
          borderTopColor: COLORS.border,
          paddingTop: 4,
          height: 85,
          paddingBottom: 28,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '500',
        },
      })}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeStack}
        options={{ title: t('home'), headerShown: false }}
      />
      <Tab.Screen
        name="ServicesTab"
        component={ServicesScreen}
        options={{ title: t('services') }}
      />
      <Tab.Screen
        name="InfoTab"
        component={GeneralInfoScreen}
        options={{ title: t('generalInfo'), headerShown: false }}
      />
      <Tab.Screen
        name="NewsTab"
        component={NewsStack}
        options={{ title: t('news'), headerShown: false }}
      />
      <Tab.Screen
        name="ContactsTab"
        component={ContactsScreen}
        options={{ title: t('contacts'), headerShown: false }}
      />
    </Tab.Navigator>
  );
}
