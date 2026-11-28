import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors } from '@/constants/theme';
import { formatDate, formatSize } from '@/utils/fs';

function countLabel(count) {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return `${count} елемент`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${count} елементи`;
  return `${count} елементів`;
}

export default function FileRow({ item, onPress, onInfo, onDelete }) {
  const subtitle = item.isDirectory
    ? `${countLabel(item.count)} · ${formatDate(item.modificationTime)}`
    : `${formatSize(item.size)} · ${formatDate(item.modificationTime)}`;

  return (
    <Pressable
      onPress={onPress}
      onLongPress={onInfo}
      style={({ pressed }) => [styles.row, item.isDirectory && styles.folderRow, pressed && styles.pressed]}>
      <View style={[styles.icon, { backgroundColor: `${item.type.color}1A` }]}>
        <Ionicons name={item.type.icon} size={22} color={item.type.color} />
      </View>

      <View style={styles.body}>
        <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
        <Text style={styles.meta} numberOfLines={1}>{subtitle}</Text>
      </View>

      <Pressable onPress={onInfo} hitSlop={8} style={styles.action}>
        <Ionicons name="information-circle-outline" size={22} color={Colors.blue} />
      </Pressable>
      <Pressable onPress={onDelete} hitSlop={8} style={styles.action}>
        <Ionicons name="trash-outline" size={20} color={Colors.red} />
      </Pressable>
      {item.isDirectory ? <Ionicons name="chevron-forward" size={18} color={Colors.muted} /> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: 14,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  folderRow: { backgroundColor: Colors.yellowSoft, borderColor: '#F1E2B3' },
  pressed: { opacity: 0.7 },
  icon: { width: 42, height: 42, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  body: { flex: 1, gap: 2 },
  name: { fontSize: 15, fontWeight: '600', color: Colors.text },
  meta: { fontSize: 12, color: Colors.muted },
  action: { padding: 4 },
});
