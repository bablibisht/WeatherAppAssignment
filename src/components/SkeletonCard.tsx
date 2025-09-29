import React from 'react';
import { View, StyleSheet } from 'react-native';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';

export default function SkeletonCard() {
  return (
    <SkeletonPlaceholder>
      <View style={styles.card}>
        <View style={styles.row}>
          <View style={styles.icon} />
          <View style={{ flex: 1 }}>
            <View style={styles.line} />
            <View style={[styles.line, { width: '60%', marginTop: 8 }]} />
          </View>
        </View>
        <View style={[styles.line, { width: '40%', marginTop: 16 }]} />
      </View>
    </SkeletonPlaceholder>
  );
}

const styles = StyleSheet.create({
  card: { padding: 16, borderRadius: 12, marginHorizontal: 16, marginTop: 24 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  icon: { width: 64, height: 64, borderRadius: 32 },
  line: { height: 16, borderRadius: 8, marginRight: 16 },
});
