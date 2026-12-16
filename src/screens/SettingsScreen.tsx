import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { SmallButton } from '../components/controls/Button';
import { SegmentControl } from '../components/controls/Segment';
import { PageHeader } from '../components/PageHeader';
import {
  fontFamilies,
  hardShadow,
  lightColors as colors,
  useThemeColors,
  useThemeStore,
} from '../theme';

function SettingRow({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.settingRow}>
      <Text style={styles.settingTitle}>{title}</Text>
      {children}
    </View>
  );
}

export function SettingsScreen() {
  const themePreference = useThemeStore(state => state.preference);
  const setThemePreference = useThemeStore(state => state.setPreference);
  const themeColors = useThemeColors();
  const [network, setNetwork] = useState<'Mainnet' | 'Testnet'>('Mainnet');

  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: themeColors.page }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <PageHeader title="Settings" subtitle="WALLET PREFERENCES" />

      <View
        style={[
          styles.settingsCard,
          {
            borderColor: themeColors.border,
            backgroundColor: themeColors.white,
            ...hardShadow(themeColors.shadow, 5),
          },
        ]}
      >
        <SettingRow title="Look">
          <SegmentControl
            options={[
              ['system', 'System'],
              ['day', 'Day'],
              ['night', 'Night'],
            ]}
            value={themePreference}
            onChange={setThemePreference}
          />
        </SettingRow>

        <SettingRow title="Network">
          <SegmentControl
            options={[
              ['Mainnet', 'Mainnet'],
              ['Testnet', 'Testnet'],
            ]}
            value={network}
            onChange={setNetwork}
          />
        </SettingRow>

        <SettingRow title="Explorer">
          <View style={styles.valueBox}>
            <Text style={styles.valueText}>explorer.xcoin.network</Text>
          </View>
        </SettingRow>

        <SettingRow title="Security">
          <View style={styles.valueBox}>
            <Text style={styles.valueText}>••••••••</Text>
          </View>
          <SmallButton label="Show seed" danger style={styles.actionButton} />
        </SettingRow>

        <SettingRow title="About">
          <Text style={styles.detailText}>XCoin Wallet 0.2.0</Text>
          <Text style={styles.detailMeta}>Open source · MIT licence</Text>
        </SettingRow>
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
  settingsCard: {
    marginTop: 10,
    borderWidth: 3,
    borderColor: colors.ink,
    backgroundColor: colors.white,
  },
  settingRow: {
    borderBottomWidth: 1,
    borderBottomColor: colors.ink,
    padding: 14,
  },
  settingTitle: {
    marginBottom: 10,
    color: colors.ink,
    fontFamily: fontFamilies.display900,
    fontSize: 18,
    fontWeight: '900',
  },
  valueBox: {
    minHeight: 44,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.ink,
    backgroundColor: colors.page,
    paddingHorizontal: 12,
  },
  valueText: {
    color: colors.ink,
    fontFamily: fontFamilies.mono600,
    fontSize: 11,
  },
  detailText: {
    color: colors.ink,
    fontFamily: fontFamilies.mono600,
    fontSize: 10,
  },
  detailMeta: {
    marginTop: 6,
    color: colors.muted,
    fontFamily: fontFamilies.mono600,
    fontSize: 9,
  },
  actionButton: {
    marginTop: 10,
  },
});
