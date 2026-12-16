import type { NavigatorScreenParams } from '@react-navigation/native';

export type RootTabParamList = {
  Wallet: undefined;
  Send: undefined;
  Receive: undefined;
  Activity: undefined;
  Settings: undefined;
};

export type RootStackParamList = {
  Tabs: NavigatorScreenParams<RootTabParamList>;
};
