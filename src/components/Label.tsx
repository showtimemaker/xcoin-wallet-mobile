import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { fontFamilies, lightColors as colors, useThemeColors } from '../theme';

export function Label({
  children,
  dark = false,
}: {
  children: React.ReactNode;
  dark?: boolean;
}) {
  const themeColors = useThemeColors();
  return (
    <View
      style={[
        styles.label,
        {
          borderColor: themeColors.border,
          backgroundColor: dark ? themeColors.ink : themeColors.page,
        },
      ]}
    >
      <Text
        style={[
          styles.labelText,
          { color: dark ? themeColors.lime : themeColors.ink },
        ]}
      >
        {children}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    alignSelf: 'flex-start',
    borderWidth: 2,
    borderColor: colors.ink,
    backgroundColor: colors.page,
    paddingHorizontal: 8,
    paddingVertical: 5,
  },
  labelText: {
    color: colors.ink,
    fontFamily: fontFamilies.mono600,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.4,
    textTransform: 'uppercase',
  },
});