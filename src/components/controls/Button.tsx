import React from 'react';
import { Pressable, StyleSheet, Text, ViewStyle } from 'react-native';

import {
  fontFamilies,
  hardShadow,
  lightColors as colors,
  useThemeColors,
} from '../../theme';

export function PrimaryButton({
  label,
  onPress,
  danger = false,
  disabled = false,
  style,
}: {
  label: string;
  onPress?: () => void;
  danger?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
}) {
  const themeColors = useThemeColors();

  return (
    <Pressable
      onPress={disabled ? undefined : onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        {
          borderColor: disabled ? themeColors.muted : themeColors.border,
          backgroundColor: disabled
            ? themeColors.surfaceSoft
            : danger
              ? themeColors.red
              : themeColors.lime,
        },
        !disabled && hardShadow(themeColors.shadow, 4),
        pressed && !disabled && styles.pressed,
        style,
      ]}
    >
      <Text
        style={[
          styles.buttonText,
          {
            color: disabled
              ? themeColors.muted
              : danger
                ? themeColors.white
                : themeColors.limeInk,
          },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

export function SmallButton({
  label,
  onPress,
  danger = false,
  disabled = false,
  style,
}: {
  label: string;
  onPress?: () => void;
  danger?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
}) {
  const themeColors = useThemeColors();

  return (
    <Pressable
      onPress={disabled ? undefined : onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.smallButton,
        {
          borderColor: disabled ? themeColors.muted : themeColors.border,
          backgroundColor: disabled
            ? themeColors.surfaceSoft
            : danger
              ? themeColors.red
              : themeColors.white,
        },
        !disabled && hardShadow(themeColors.shadow, 3),
        pressed && !disabled && styles.pressed,
        style,
      ]}
    >
      <Text
        style={[
          styles.smallButtonText,
          {
            color: disabled
              ? themeColors.muted
              : danger
                ? themeColors.white
                : themeColors.ink,
          },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressed: {
    transform: [{ translateX: 2 }, { translateY: 2 }],
    opacity: 0.9,
  },
  button: {
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: colors.ink,
    backgroundColor: colors.lime,
    paddingHorizontal: 16,
    paddingVertical: 13,
  },
  buttonText: {
    color: colors.ink,
    fontFamily: fontFamilies.mono600,
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  smallButton: {
    alignSelf: 'flex-start',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: colors.ink,
    backgroundColor: colors.white,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  smallButtonText: {
    fontFamily: fontFamilies.mono600,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
});