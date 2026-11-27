import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet, Text, View } from 'react-native';

import { Colors } from '@/constants/theme';
import { formatSize } from '@/utils/fs';

function Stat({ color, label, value }) {
  return (
    <View style={styles.stat}>
      <View style={[styles.dot, { backgroundColor: color }]} />
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={styles.statValue}>{value}</Text>
    </View>
  );
}

export default function StorageCard({ stats }) {
  const percent = Math.round(stats.usedPercent * 100);

  return (
    <View style={styles.card}>
      <View style={styles.head}>
        <View style={styles.icon}>
          <Ionicons name="server" size={18} color="#fff" />
        </View>
        <Text style={styles.title}>Пам&apos;ять пристрою</Text>
        <Text style={styles.percent}>{percent}%</Text>
      </View>

      <View style={styles.track}>
        <View style={[styles.fill, { width: `${percent}%` }]} />
      </View>

      <View style={styles.stats}>
        <Stat color={Colors.blue} label="Загалом" value={formatSize(stats.total)} />
        <Stat color={Colors.orange} label="Зайнято" value={formatSize(stats.used)} />
        <Stat color={Colors.green} label="Вільно" value={formatSize(stats.free)} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    gap: 12,
    borderRadius: 18,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  head: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  icon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: Colors.blue,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { flex: 1, fontSize: 16, fontWeight: '700', color: Colors.text },
  percent: { fontSize: 16, fontWeight: '800', color: Colors.orange },
  track: { height: 10, borderRadius: 99, backgroundColor: Colors.greenSoft, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: 99, backgroundColor: Colors.orange },
  stats: { flexDirection: 'row', justifyContent: 'space-between' },
  stat: { flex: 1, gap: 2 },
  dot: { width: 8, height: 8, borderRadius: 4, marginBottom: 2 },
  statLabel: { fontSize: 12, color: Colors.muted },
  statValue: { fontSize: 15, fontWeight: '700', color: Colors.text },
});
