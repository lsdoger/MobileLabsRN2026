import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors } from '@/constants/theme';

export default function ScoreCard({ score, completed, total, onCenter }) {
  return (
    <View style={styles.card}>
      <View style={styles.top}>
        <View style={styles.labelRow}>
          <View style={styles.icon}>
            <Ionicons name="trophy" size={18} color="#fff" />
          </View>
          <View>
            <Text style={styles.label}>РАХУНОК</Text>
            <Text style={styles.subtitle}>очок за жести</Text>
          </View>
        </View>
        <Pressable onPress={onCenter} hitSlop={8} style={({ pressed }) => [styles.center, pressed && { opacity: 0.6 }]}>
          <Ionicons name="locate-outline" size={16} color={Colors.blue} />
          <Text style={styles.centerText}>Центр</Text>
        </Pressable>
      </View>
      <View style={styles.bottom}>
        <Text style={styles.value}>{score}</Text>
        <View style={styles.pill}>
          <Ionicons name="checkmark-done" size={14} color={Colors.blue} />
          <Text style={styles.pillText}>{completed} / {total} завдань</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    gap: 6,
    borderRadius: 18,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  labelRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  icon: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.blue },
  label: { fontSize: 13, fontWeight: '700', letterSpacing: 1, color: Colors.text },
  subtitle: { fontSize: 12, color: Colors.muted },
  center: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 99,
    backgroundColor: Colors.blueSoft,
  },
  centerText: { fontSize: 12, fontWeight: '700', color: Colors.blue },
  bottom: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  value: { fontSize: 44, fontWeight: '800', color: Colors.text },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 99,
    backgroundColor: Colors.blueSoft,
  },
  pillText: { fontSize: 12, fontWeight: '700', color: Colors.blue },
});
