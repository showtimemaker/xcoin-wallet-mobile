import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import {
  fontFamilies,
  hardShadow,
  lightColors as colors,
  useThemeColors,
} from '../../theme';

export function SegmentControl<T extends string>({
  options,
  value,
  onChange,
}: {
  options: ReadonlyArray<readonly [T, string]>;
  value: T;
  onChange: (value: T) => void;
}) {
  const themeColors = useThemeColors();

  return (
    <View
      style={[
        styles.segment,
        {
          borderColor: themeColors.border,
          ...hardShadow(themeColors.shadow, 3),
        },
      ]}
    >
      {options.map(([optionValue, label], index) => {
        const active = value === optionValue;
        return (
          <Pressable
            key={optionValue}
            onPress={() => onChange(optionValue)}
            style={({ pressed }) => [
              styles.segmentItem,
              index < options.length - 1 && {
                borderRightWidth: 2,
                borderRightColor: themeColors.border,
              },
              { backgroundColor: active ? themeColors.lime : themeColors.white },
              pressed && styles.segmentPressed,
            ]}
          >
            <Text
              style={[
                styles.segmentText,
                { color: active ? themeColors.limeInk : themeColors.ink },
              ]}
            >
              {label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  segment: {
    height: 44,
    flexDirection: 'row',
    borderWidth: 3,
    borderColor: colors.ink,
  },
  segmentItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentPressed: {
    opacity: 0.82,
  },
  segmentText: {
    textAlign: 'center',
    fontFamily: fontFamilies.mono600,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
});