import 'react-native-gesture-handler';

import React, { useEffect } from 'react';
import { StatusBar, StyleSheet, Text, useColorScheme, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import {
  fontFamilies,
  lightColors as colors,
  useThemeColors,
  useThemeStore,
} from './src/theme';
import { HomeScreen } from './src/screens/HomeScreen';
import { SendScreen } from './src/screens/SendScreen';
import { ReceiveScreen } from './src/screens/ReceiveScreen';
import { ActivityScreen } from './src/screens/ActivityScreen';
import { SettingsScreen } from './src/screens/SettingsScreen';
import type { RootStackParamList, RootTabParamList } from './src/navigation/types';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<RootTabParamList>();

const tabIcons: Record<keyof RootTabParamList, string> = {
  Wallet: 'W',
  Send: 'S',
  Receive: 'R',
  Activity: 'A',
  Settings: 'G',
};

function TabIcon({
  name,
  focused,
}: {
  name: keyof RootTabParamList;
  focused: boolean;
}) {
  const themeColors = useThemeColors();
  return (
    <View
      style={[
        styles.tabIcon,
        {
          borderColor: themeColors.ink,
          backgroundColor: focused ? themeColors.lime : themeColors.white,
        },
      ]}
    >
      <Text style={[styles.tabIconText, { color: themeColors.ink }]}>{tabIcons[name]}</Text>
    </View>
  );
}

function WalletTabIcon({ focused }: { focused: boolean }) {
  return <TabIcon name="Wallet" focused={focused} />;
}

function SendTabIcon({ focused }: { focused: boolean }) {
  return <TabIcon name="Send" focused={focused} />;
}

function ReceiveTabIcon({ focused }: { focused: boolean }) {
  return <TabIcon name="Receive" focused={focused} />;
}

function ActivityTabIcon({ focused }: { focused: boolean }) {
  return <TabIcon name="Activity" focused={focused} />;
}

function SettingsTabIcon({ focused }: { focused: boolean }) {
  return <TabIcon name="Settings" focused={focused} />;
}

function Tabs() {
  const themeColors = useThemeColors();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          height: 72,
          paddingTop: 8,
          paddingBottom: 8,
          backgroundColor: themeColors.page,
          borderTopWidth: 2,
          borderTopColor: themeColors.ink,
        },
        tabBarActiveTintColor: themeColors.ink,
        tabBarInactiveTintColor: themeColors.muted,
        tabBarLabelStyle: {
          marginTop: 2,
          fontFamily: fontFamilies.mono600,
          fontSize: 9,
          fontWeight: '700',
          textTransform: 'uppercase',
        },
      }}
    >
      <Tab.Screen
        name="Wallet"
        component={HomeScreen}
        options={{ tabBarIcon: WalletTabIcon }}
      />
      <Tab.Screen
        name="Send"
        component={SendScreen}
        options={{ tabBarIcon: SendTabIcon }}
      />
      <Tab.Screen
        name="Receive"
        component={ReceiveScreen}
        options={{ tabBarIcon: ReceiveTabIcon }}
      />
      <Tab.Screen
        name="Activity"
        component={ActivityScreen}
        options={{ tabBarIcon: ActivityTabIcon }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{ tabBarIcon: SettingsTabIcon }}
      />
    </Tab.Navigator>
  );
}

function App() {
  const systemColorScheme = useColorScheme();
  const resolvedTheme = useThemeStore(state => state.resolved);
  const setSystemDark = useThemeStore(state => state.setSystemDark);
  const themeColors = useThemeColors();

  useEffect(() => {
    setSystemDark(systemColorScheme === 'dark');
  }, [setSystemDark, systemColorScheme]);

  return (
    <SafeAreaProvider>
      <StatusBar
        barStyle={resolvedTheme === 'night' ? 'light-content' : 'dark-content'}
      />
      <SafeAreaView
        style={[styles.app, { backgroundColor: themeColors.page }]}
        edges={['top', 'bottom']}
      >
        <NavigationContainer>
          <Stack.Navigator
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: themeColors.page },
            }}
          >
            <Stack.Screen name="Tabs" component={Tabs} />
          </Stack.Navigator>
        </NavigationContainer>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  app: {
    flex: 1,
    backgroundColor: colors.page,
  },
  tabIcon: {
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.ink,
  },
  tabIconActive: {
    backgroundColor: colors.lime,
  },
  tabIconInactive: {
    backgroundColor: colors.white,
  },
  tabIconText: {
    color: colors.ink,
    fontFamily: fontFamilies.mono600,
    fontSize: 12,
    fontWeight: '900',
  },
});

export default App;
