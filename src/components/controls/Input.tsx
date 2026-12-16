import React from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

import {
  fontFamilies,
  hardShadow,
  lightColors as colors,
  useThemeColors,
} from '../../theme';

export function Field({
  label,
  value,
  onChangeText,
  placeholder,
  suffix,
  error,
  disabled = false,
}: {
  label: string;
  value?: string;
  onChangeText?: (value: string) => void;
  placeholder?: string;
  suffix?: string;
  error?: string;
  disabled?: boolean;
}) {
  const themeColors = useThemeColors();

  return (
    <View style={styles.field}>
      <Text style={[styles.fieldLabel, { color: themeColors.ink }]}>{label}</Text>
      <View
        style={[
          styles.inputBox,
          {
            borderColor: error ? themeColors.red : themeColors.border,
            backgroundColor: disabled
              ? themeColors.surfaceSoft
              : themeColors.white,
          },
          !disabled && hardShadow(themeColors.shadow, 3),
        ]}
      >
        <TextInput
          style={[styles.inputText, { color: themeColors.ink }]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={themeColors.muted}
          cursorColor={themeColors.ink}
          editable={!disabled}
          autoCapitalize="none"
          autoCorrect={false}
        />
        {suffix ? (
          <Text style={[styles.inputSuffix, { color: themeColors.muted }]}>
            {suffix}
          </Text>
        ) : null}
      </View>
      {error ? (
        <Text style={[styles.fieldError, { color: themeColors.red }]}>{error}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    gap: 8,
  },
  fieldLabel: {
    color: colors.ink,
    fontFamily: fontFamilies.mono600,
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 1.3,
    textTransform: 'uppercase',
  },
  fieldError: {
    fontFamily: fontFamilies.mono600,
    fontSize: 12,
    fontWeight: '600',
  },
  inputBox: {
    minHeight: 50,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: colors.ink,
    backgroundColor: colors.white,
    paddingHorizontal: 12,
  },
  inputText: {
    flex: 1,
    color: colors.ink,
    fontFamily: fontFamilies.mono600,
    fontSize: 13,
    paddingVertical: 12,
  },
  inputSuffix: {
    color: colors.muted,
    fontFamily: fontFamilies.mono600,
    fontSize: 12,
    fontWeight: '700',
    marginLeft: 8,
  },
});