import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';

import { PrimaryButton } from '../components/controls/Button';
import { Label } from '../components/Label';
import { PageHeader } from '../components/PageHeader';
import {
  fontFamilies,
  hardShadow,
  lightColors as colors,
  useThemeColors,
} from '../theme';
import type { RootStackParamList } from '../navigation/types';

type Navigation = NativeStackNavigationProp<RootStackParamList>;

const overviewStats = [
  { label: 'Available now', value: '12.84 XID' },
  { label: 'Confirming', value: '0.00 XID' },
  { label: 'Mined, maturing', value: '0.00 XID' },
  { label: 'Block height', value: '1,284,072' },
];

export function HomeScreen() {
  const navigation = useNavigation<Navigation>();
  const themeColors = useThemeColors();

  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: themeColors.page }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <PageHeader
        title="XCoin Wallet"
        subtitle="XPA · MAINNET"
        right={
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>X</Text>
          </View>
        }
      />

      <View
        style={[
          styles.overviewSection,
          {
            borderColor: themeColors.border,
            backgroundColor: themeColors.white,
            ...hardShadow(themeColors.shadow, 5),
          },
        ]}
      >
        <View
          style={[
            styles.balanceHero,
            { borderBottomColor: themeColors.border },
          ]}
        >
          <Label dark>Balance</Label>
          <View style={styles.balanceLine}>
            <Text style={styles.balance}>12.84</Text>
            <Text style={styles.currency}>XID</Text>
          </View>
          <View style={styles.actions}>
            <PrimaryButton
              label="Send"
              style={styles.actionButton}
              onPress={() => navigation.navigate('Tabs', { screen: 'Send' })}
            />
            <PrimaryButton
              label="Receive"
              style={styles.receiveButton}
              onPress={() => navigation.navigate('Tabs', { screen: 'Receive' })}
            />
          </View>
        </View>

        {overviewStats.map((stat, index) => (
          <View
            key={stat.label}
            style={[
              styles.overviewRow,
              index < overviewStats.length - 1 && {
                borderBottomColor: themeColors.border,
              },
              index === overviewStats.length - 1 && styles.overviewRowLast,
            ]}
          >
            <Text style={styles.overviewLabel}>{stat.label}</Text>
            <Text style={styles.overviewValue}>{stat.value}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.page,
  },
  content: {
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 24,
  },
  avatar: {
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: colors.ink,
    backgroundColor: colors.lime,
  },
  avatarText: {
    fontFamily: fontFamilies.display900,
    fontSize: 20,
    fontWeight: '900',
  },
  overviewSection: {
    marginTop: 10,
    borderWidth: 3,
    borderColor: colors.ink,
    backgroundColor: colors.white,
  },
  balanceHero: {
    backgroundColor: colors.lime,
    borderBottomWidth: 3,
    borderBottomColor: colors.ink,
    padding: 18,
  },
  balanceLine: {
    marginTop: 14,
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  balance: {
    color: colors.ink,
    fontFamily: fontFamilies.display900,
    fontSize: 58,
    fontWeight: '900',
  },
  currency: {
    marginLeft: 8,
    color: colors.ink,
    fontFamily: fontFamilies.mono600,
    fontSize: 16,
    fontWeight: '900',
  },
  actions: {
    marginTop: 18,
    flexDirection: 'row',
    gap: 10,
  },
  actionButton: {
    flex: 1,
  },
  receiveButton: {
    flex: 1,
    backgroundColor: colors.white,
  },
  overviewRow: {
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: 12,
    borderBottomWidth: 2,
    borderBottomColor: colors.ink,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  overviewRowLast: {
    borderBottomWidth: 0,
  },
  overviewLabel: {
    color: colors.muted,
    fontFamily: fontFamilies.mono600,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  overviewValue: {
    color: colors.ink,
    fontFamily: fontFamilies.display900,
    fontSize: 20,
    fontWeight: '900',
  },
});
