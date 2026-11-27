import Ionicons from '@expo/vector-icons/Ionicons';
import { Fragment, useRef } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Colors } from '@/constants/theme';

export default function Breadcrumb({ crumbs, onNavigate, onUp }) {
  const scrollRef = useRef(null);
  const canGoUp = crumbs.length > 1;

  return (
    <View style={styles.row}>
      <Pressable
        onPress={onUp}
        disabled={!canGoUp}
        hitSlop={6}
        style={[styles.up, !canGoUp && styles.upDisabled]}>
        <Ionicons name="arrow-up" size={18} color={canGoUp ? '#fff' : Colors.muted} />
      </Pressable>

      <ScrollView
        ref={scrollRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: false })}
        contentContainerStyle={styles.path}>
        {crumbs.map((crumb, index) => {
          const last = index === crumbs.length - 1;
          return (
            <Fragment key={crumb.uri}>
              {index > 0 ? <Ionicons name="chevron-forward" size={14} color={Colors.muted} /> : null}
              <Pressable onPress={() => onNavigate(crumb.uri)} disabled={last} style={[styles.crumb, last && styles.current]}>
                {index === 0 ? <Ionicons name="home" size={13} color={last ? '#fff' : Colors.blue} /> : null}
                <Text style={[styles.label, last && styles.currentLabel]} numberOfLines={1}>
                  {crumb.label}
                </Text>
              </Pressable>
            </Fragment>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  up: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: Colors.blue,
    alignItems: 'center',
    justifyContent: 'center',
  },
  upDisabled: { backgroundColor: Colors.border },
  path: { alignItems: 'center', gap: 4, paddingRight: 8 },
  crumb: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 99,
    backgroundColor: Colors.blueSoft,
  },
  current: { backgroundColor: Colors.blue },
  label: { fontSize: 13, fontWeight: '600', color: Colors.blue, maxWidth: 160 },
  currentLabel: { color: '#fff' },
});
