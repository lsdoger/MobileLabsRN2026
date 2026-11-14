import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet, Text, View } from 'react-native';

import { Colors, GESTURE_HINTS } from '@/constants/theme';

export default function HintCard() {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Ionicons name="hand-left-outline" size={18} color={Colors.blue} />
        <Text style={styles.title}>Жести та бали</Text>
      </View>
      {GESTURE_HINTS.map((hint) => (
        <View key={hint.title} style={styles.row}>
          <View style={[styles.icon, { backgroundColor: `${hint.color}18` }]}>
            <Ionicons name={hint.icon} size={16} color={hint.color} />
          </View>
          <Text style={styles.label}>{hint.title}</Text>
          <Text style={[styles.points, { color: hint.color }]}>{hint.points}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 14,
    gap: 10,
    borderRadius: 16,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  header: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  title: { fontSize: 15, fontWeight: '700', color: Colors.text },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  icon: { width: 28, height: 28, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  label: { flex: 1, fontSize: 13, color: Colors.text },
  points: { fontSize: 13, fontWeight: '700' },
});
