import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { fontFamilies, lightColors as colors, useThemeColors } from '../theme';

export function Row({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  const themeColors = useThemeColors();
  return (
    <View
      style={[
        styles.row,
        { borderBottomColor: themeColors.border },
        accent && { backgroundColor: themeColors.lime },
      ]}
    >
      <Text
        style={[
          styles.rowLabel,
          { color: accent ? themeColors.ink : themeColors.muted },
        ]}
      >
        {label}
      </Text>
      <Text
        style={[
          styles.rowValue,
          { color: themeColors.ink },
          accent && styles.rowValueAccent,
        ]}
      >
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 2,
    borderBottomColor: colors.ink,
    paddingHorizontal: 14,
  },
  rowLabel: {
    color: colors.muted,
    fontFamily: fontFamilies.mono600,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  rowValue: {
    color: colors.ink,
    fontFamily: fontFamilies.mono600,
    fontSize: 12,
  },
  rowValueAccent: {
    fontWeight: '900',
  },
});