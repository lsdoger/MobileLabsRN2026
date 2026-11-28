import Ionicons from '@expo/vector-icons/Ionicons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Button from '@/components/button';
import { Colors, FOLDER_TYPE } from '@/constants/theme';
import { formatDate, formatSize, getEntryInfo, getFileType } from '@/utils/fs';

function Row({ label, value, mono }) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={[styles.value, mono && styles.mono]} selectable>{value}</Text>
    </View>
  );
}

export default function InfoScreen() {
  const { uri, dir } = useLocalSearchParams();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const isDirectory = dir === '1';
  const info = useMemo(() => getEntryInfo(uri, isDirectory), [uri, isDirectory]);
  const type = isDirectory ? FOLDER_TYPE : getFileType(info.name);

  return (
    <ScrollView contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 24 }]}>
      <View style={styles.hero}>
        <View style={[styles.icon, { backgroundColor: `${type.color}1A` }]}>
          <Ionicons name={type.icon} size={40} color={type.color} />
        </View>
        <Text style={styles.name}>{info.name}</Text>
        <Text style={styles.type}>{info.type}</Text>
      </View>

      <View style={styles.card}>
        <Row label="Назва" value={info.name} />
        <Row label="Тип" value={info.type} />
        {isDirectory ? (
          <Row label="Елементів" value={String(info.count)} />
        ) : (
          <>
            <Row label="Розширення" value={info.extension === '—' ? '—' : info.extension.replace(/^\./, '')} />
            {info.mimeType !== '—' ? <Row label="MIME-тип" value={info.mimeType} /> : null}
          </>
        )}
        <Row label="Розмір" value={`${formatSize(info.size)}${info.size >= 1024 ? ` (${info.size} байт)` : ''}`} />
        <Row label="Змінено" value={formatDate(info.modificationTime)} />
        <Row label="Створено" value={formatDate(info.creationTime)} />
        <Row label="Шлях" value={decodeURIComponent(info.uri)} mono />
      </View>

      <Button title="Закрити" variant="secondary" onPress={() => router.back()} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, gap: 16 },
  hero: { alignItems: 'center', gap: 6, paddingVertical: 8 },
  icon: { width: 80, height: 80, borderRadius: 22, alignItems: 'center', justifyContent: 'center', marginBottom: 6 },
  name: { fontSize: 20, fontWeight: '800', color: Colors.text, textAlign: 'center' },
  type: { fontSize: 14, color: Colors.muted },
  card: {
    paddingHorizontal: 16,
    borderRadius: 16,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  row: { paddingVertical: 12, gap: 2, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: Colors.border },
  label: { fontSize: 12, color: Colors.muted },
  value: { fontSize: 15, color: Colors.text },
  mono: { fontFamily: 'monospace', fontSize: 12 },
});
