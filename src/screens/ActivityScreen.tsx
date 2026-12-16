import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { SegmentControl } from '../components/controls/Segment';
import { Label } from '../components/Label';
import { PageHeader } from '../components/PageHeader';
import {
  fontFamilies,
  hardShadow,
  lightColors as colors,
  useThemeColors,
} from '../theme';

const transactions = [
  { type: 'Received', address: 'xpa1…8m2q', date: 'Today, 14:32', amount: '+2.500 XID', status: 'Confirmed' },
  { type: 'Sent', address: 'xpa1…4k9r', date: 'Today, 09:18', amount: '-0.840 XID', status: 'Confirmed' },
  { type: 'Received', address: 'xpa1…1x7v', date: 'Dec 12', amount: '+0.250 XID', status: 'Pending' },
  { type: 'Sent', address: 'xpa1…7p3z', date: 'Dec 10', amount: '-1.200 XID', status: 'Confirmed' },
];

export function ActivityScreen() {
  const [filter, setFilter] = useState<'All' | 'In' | 'Out'>('All');
  const themeColors = useThemeColors();
  const filteredTransactions = transactions.filter(item => {
    if (filter === 'In') return item.type === 'Received';
    if (filter === 'Out') return item.type === 'Sent';
    return true;
  });

  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: themeColors.page }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <PageHeader title="Activity" subtitle="TRANSACTION HISTORY" />

      <View style={styles.filterContainer}>
        <SegmentControl
          options={[
            ['All', 'All'],
            ['In', 'In'],
            ['Out', 'Out'],
          ]}
          value={filter}
          onChange={setFilter}
        />
      </View>

      <View
        style={[
          styles.list,
          {
            borderColor: themeColors.border,
            backgroundColor: themeColors.white,
            ...hardShadow(themeColors.shadow, 5),
          },
        ]}
      >
        {filteredTransactions.map((item, index) => (
          <View
            key={`${item.type}-${item.date}`}
            style={[
              styles.transaction,
              {
                borderBottomColor: themeColors.ink,
              },
              index === filteredTransactions.length - 1 && styles.transactionLast,
            ]}
          >
            <View style={[styles.direction, item.type === 'Received' && styles.directionIn]}>
              <Text style={styles.directionText}>
                {item.type === 'Received' ? 'IN' : 'OUT'}
              </Text>
            </View>
            <View style={styles.transactionInfo}>
              <Text style={styles.transactionType}>{item.type}</Text>
              <Text style={styles.transactionMeta}>{item.address} · {item.date}</Text>
            </View>
            <View style={styles.transactionAmount}>
              <Text style={styles.amount}>{item.amount}</Text>
              {item.status === 'Pending' ? (
                <Label>Pending</Label>
              ) : (
                <Text style={styles.confirmed}>Confirmed</Text>
              )}
            </View>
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
  filterContainer: {
    marginTop: 10,
    marginBottom: 14,
  },
  list: {
    borderWidth: 3,
    borderColor: colors.ink,
    backgroundColor: colors.white,
  },
  transaction: {
    minHeight: 86,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: colors.ink,
    paddingHorizontal: 10,
  },
  transactionLast: {
    borderBottomWidth: 0,
  },
  direction: {
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.ink,
    backgroundColor: colors.soft,
  },
  directionIn: {
    backgroundColor: colors.lime,
  },
  directionText: {
    color: colors.ink,
    fontFamily: fontFamilies.mono600,
    fontSize: 9,
    fontWeight: '900',
  },
  transactionInfo: {
    flex: 1,
    marginLeft: 10,
  },
  transactionType: {
    color: colors.ink,
    fontFamily: fontFamilies.display900,
    fontSize: 18,
    fontWeight: '900',
  },
  transactionMeta: {
    marginTop: 4,
    color: colors.muted,
    fontFamily: fontFamilies.mono600,
    fontSize: 9,
  },
  transactionAmount: {
    alignItems: 'flex-end',
  },
  amount: {
    color: colors.ink,
    fontFamily: fontFamilies.display900,
    fontSize: 15,
    fontWeight: '900',
  },
  confirmed: {
    marginTop: 5,
    color: colors.muted,
    fontFamily: fontFamilies.mono600,
    fontSize: 8,
  },
});
