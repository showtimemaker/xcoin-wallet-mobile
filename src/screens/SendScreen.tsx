import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { PrimaryButton } from '../components/controls/Button';
import { Field } from '../components/controls/Input';
import { Label } from '../components/Label';
import { PageHeader } from '../components/PageHeader';
import { Row } from '../components/Row';
import {
  fontFamilies,
  hardShadow,
  lightColors as colors,
  useThemeColors,
} from '../theme';

export function SendScreen() {
  const themeColors = useThemeColors();
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');

  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: themeColors.page }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <PageHeader title="Send" subtitle="NEW TRANSACTION" />

      <View
        style={[
          styles.formCard,
          {
            borderColor: themeColors.border,
            backgroundColor: themeColors.white,
            ...hardShadow(themeColors.shadow, 5),
          },
        ]}
      >
        <Field
          label="Recipient address"
          value={recipient}
          onChangeText={setRecipient}
          placeholder="Enter XCoin address"
        />
        <View style={styles.fieldGap} />
        <Field
          label="Amount"
          value={amount}
          onChangeText={setAmount}
          placeholder="0.0000"
          suffix="XID"
        />
        <View style={styles.availableRow}>
          <Text style={styles.availableLabel}>AVAILABLE</Text>
          <Text style={styles.availableValue}>12.84 XID</Text>
        </View>
        <PrimaryButton label="Review transaction →" />
      </View>

      <View style={styles.previewHeader}>
        <Text style={styles.sectionTitle}>Review</Text>
        <Label>READY</Label>
      </View>
      <View
        style={[
          styles.previewCard,
          {
            borderColor: themeColors.border,
            backgroundColor: themeColors.white,
            ...hardShadow(themeColors.shadow, 5),
          },
        ]}
      >
        <Row label="Network fee" value="0.00042 XID" />
        <Row label="You send" value="2.50000 XID" />
        <Row label="Balance after" value="10.33958 XID" accent />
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
  formCard: {
    marginTop: 10,
    borderWidth: 3,
    borderColor: colors.ink,
    backgroundColor: colors.white,
    padding: 16,
  },
  fieldGap: {
    height: 16,
  },
  availableRow: {
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  availableLabel: {
    color: colors.muted,
    fontFamily: fontFamilies.mono600,
    fontSize: 9,
  },
  availableValue: {
    color: colors.ink,
    fontFamily: fontFamilies.mono600,
    fontSize: 11,
    fontWeight: '700',
  },
  previewHeader: {
    marginTop: 24,
    marginBottom: 9,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    color: colors.ink,
    fontFamily: fontFamilies.display900,
    fontSize: 24,
    fontWeight: '900',
  },
  previewCard: {
    borderWidth: 3,
    borderColor: colors.ink,
    backgroundColor: colors.white,
  },
});
