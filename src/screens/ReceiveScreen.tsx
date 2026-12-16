import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { PrimaryButton } from '../components/controls/Button';
import { Label } from '../components/Label';
import { PageHeader } from '../components/PageHeader';
import {
  fontFamilies,
  hardShadow,
  lightColors as colors,
  useThemeColors,
} from '../theme';

const qrCells = [
  1, 1, 1, 0, 1, 1, 1,
  1, 0, 1, 0, 1, 0, 1,
  1, 1, 1, 1, 1, 1, 1,
  0, 1, 0, 1, 0, 1, 0,
  1, 1, 1, 0, 1, 1, 1,
  1, 0, 1, 1, 1, 0, 1,
  1, 1, 1, 0, 1, 1, 1,
];

export function ReceiveScreen() {
  const themeColors = useThemeColors();

  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: themeColors.page }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <PageHeader title="Receive" subtitle="YOUR XID ADDRESS" />

      <View
        style={[
          styles.qrCard,
          {
            borderColor: themeColors.border,
            backgroundColor: themeColors.white,
            ...hardShadow(themeColors.shadow, 5),
          },
        ]}
      >
        <Label dark>Scan to receive</Label>
        <View style={styles.qr}>
          {qrCells.map((cell, index) => (
            <View
              key={index}
              style={[
                styles.qrCell,
                cell === 1 ? styles.qrCellFilled : styles.qrCellEmpty,
              ]}
            />
          ))}
        </View>
        <Text style={styles.address}>
          xpa1r7m9k2vx...c4wq2
        </Text>
        <PrimaryButton label="Copy address" />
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
  qrCard: {
    marginTop: 10,
    alignItems: 'center',
    borderWidth: 3,
    borderColor: colors.ink,
    backgroundColor: colors.white,
    padding: 18,
  },
  qr: {
    width: 238,
    height: 238,
    marginTop: 18,
    flexDirection: 'row',
    flexWrap: 'wrap',
    borderWidth: 14,
    borderColor: colors.ink,
    backgroundColor: colors.white,
  },
  qrCell: {
    width: '14.285%',
    height: '14.285%',
  },
  qrCellFilled: {
    backgroundColor: colors.ink,
  },
  qrCellEmpty: {
    backgroundColor: colors.white,
  },
  address: {
    marginVertical: 16,
    color: colors.ink,
    fontFamily: fontFamilies.mono600,
    fontSize: 12,
  },
});
