import React from 'react';
import { View, ActivityIndicator, Text, StyleSheet } from 'react-native';

export default function LoadingSpinner({ message = 'Loading...', size = 'large', color = '#ff6b35' }) {
  return (
    <View style={styles.container}>
      <ActivityIndicator size={size} color={color} />
      {message ? <Text style={styles.text}>{message}</Text> : null}
    </View>
  );
}

export function SkeletonLoader({ type = 'card', count = 3 }) {
  const items = Array.from({ length: count }, (_, i) => i);

  if (type === 'card') {
    return (
      <View style={styles.skeletonContainer}>
        {items.map((i) => (
          <View key={i} style={styles.skeletonCard}>
            <View style={styles.skeletonIcon} />
            <View style={styles.skeletonContent}>
              <View style={styles.skeletonLine} />
              <View style={[styles.skeletonLine, { width: '60%' }]} />
            </View>
          </View>
        ))}
      </View>
    );
  }

  return (
    <View style={styles.skeletonContainer}>
      {items.map((i) => (
        <View key={i} style={styles.skeletonRow}>
          <View style={styles.skeletonCircle} />
          <View style={styles.skeletonContent}>
            <View style={styles.skeletonLine} />
            <View style={[styles.skeletonLine, { width: '40%' }]} />
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  text: {
    marginTop: 12,
    fontSize: 14,
    color: '#8e8e93',
    fontWeight: '500',
  },
  skeletonContainer: {
    paddingHorizontal: 24,
    gap: 12,
  },
  skeletonCard: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 16,
    gap: 14,
  },
  skeletonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
  },
  skeletonIcon: {
    width: 64,
    height: 64,
    backgroundColor: '#e8e8ed',
    borderRadius: 16,
  },
  skeletonCircle: {
    width: 40,
    height: 40,
    backgroundColor: '#e8e8ed',
    borderRadius: 20,
  },
  skeletonContent: {
    flex: 1,
    gap: 8,
  },
  skeletonLine: {
    height: 14,
    backgroundColor: '#e8e8ed',
    borderRadius: 8,
    width: '80%',
  },
});