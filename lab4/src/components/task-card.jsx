import Ionicons from '@expo/vector-icons/Ionicons';
import { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import Badge from '@/components/badge';
import { Colors } from '@/constants/theme';

function TaskCard({ item }) {
  const percent = `${Math.round(item.ratio * 100)}%`;

  return (
    <View style={styles.card}>
      <View style={styles.top}>
        <View style={[styles.icon, { backgroundColor: item.completed ? Colors.greenSoft : Colors.blueSoft }]}>
          <Ionicons
            name={item.completed ? 'checkmark' : item.icon}
            size={20}
            color={item.completed ? Colors.green : item.color}
          />
        </View>
        <View style={styles.body}>
          <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
          <Text style={styles.description} numberOfLines={2}>{item.description}</Text>
        </View>
        <Badge label={item.completed ? 'Виконано' : 'В процесі'} />
      </View>
      <View style={styles.progressRow}>
        <View style={styles.track}>
          <View style={[styles.fill, { width: percent, backgroundColor: item.completed ? Colors.green : Colors.blue }]} />
        </View>
        <Text style={[styles.progress, item.completed && { color: Colors.green }]}>{item.progressText}</Text>
      </View>
    </View>
  );
}

export default memo(TaskCard);

const styles = StyleSheet.create({
  card: {
    padding: 14,
    gap: 12,
    borderRadius: 16,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  top: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  icon: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center' },
  body: { flex: 1, gap: 3 },
  title: { fontSize: 15, fontWeight: '700', color: Colors.text },
  description: { fontSize: 12, lineHeight: 17, color: Colors.muted },
  progressRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  track: { flex: 1, height: 6, borderRadius: 99, backgroundColor: '#EEF1F5', overflow: 'hidden' },
  fill: { height: '100%', borderRadius: 99 },
  progress: { minWidth: 66, textAlign: 'right', fontSize: 12, fontWeight: '700', color: Colors.blue },
});
