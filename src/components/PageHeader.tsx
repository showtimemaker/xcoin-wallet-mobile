import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { fontFamilies, lightColors as colors, useThemeColors } from '../theme';

export function PageHeader({
  title,
  subtitle,
  left,
  right,
}: {
  title: string;
  subtitle?: string;
  left?: React.ReactNode;
  right?: React.ReactNode;
}) {
  const themeColors = useThemeColors();
  return (
    <View style={styles.pageHeader}>
      {left}
      <View style={styles.pageHeaderTitle}>
        <Text style={[styles.title, { color: themeColors.ink }]}>{title}</Text>
        {subtitle ? (
          <Text style={[styles.subtitle, { color: themeColors.muted }]}>{subtitle}</Text>
        ) : null}
      </View>
      {right}
    </View>
  );
}

const styles = StyleSheet.create({
  pageHeader: {
    minHeight: 54,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
  },
  pageHeaderTitle: {
    flex: 1,
  },
  title: {
    color: colors.ink,
    fontFamily: fontFamilies.display900,
    fontSize: 34,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  subtitle: {
    marginTop: 2,
    color: colors.muted,
    fontFamily: fontFamilies.mono600,
    fontSize: 10,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
});