import Ionicons from '@expo/vector-icons/Ionicons';
import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Breadcrumb from '@/components/breadcrumb';
import Button from '@/components/button';
import Chips from '@/components/chips';
import FileRow from '@/components/file-row';
import StorageCard from '@/components/storage-card';
import { Colors } from '@/constants/theme';
import {
  ROOTS,
  buildBreadcrumb,
  deleteEntry,
  getStorageStats,
  isSameDir,
  isTextFile,
  uriParam,
  listDirectory,
  parentUri,
  seedDocuments,
} from '@/utils/fs';

const ROOT_OPTIONS = Object.entries(ROOTS).map(([key, root]) => ({ key, label: root.label }));

export default function FileManagerScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [rootKey, setRootKey] = useState('document');
  const [currentUri, setCurrentUri] = useState(() => {
    seedDocuments();
    return ROOTS.document.dir.uri;
  });
  const [items, setItems] = useState([]);
  const [stats, setStats] = useState(getStorageStats);
  const [error, setError] = useState(null);

  const rootUri = ROOTS[rootKey].dir.uri;
  const crumbs = useMemo(
    () => buildBreadcrumb(rootUri, currentUri, ROOTS[rootKey].label),
    [rootUri, currentUri, rootKey],
  );

  const refresh = useCallback(() => {
    try {
      setItems(listDirectory(currentUri));
      setError(null);
    } catch (e) {
      setItems([]);
      setError(e.message);
    }
    setStats(getStorageStats());
  }, [currentUri]);

  useFocusEffect(refresh);

  function changeRoot(key) {
    setRootKey(key);
    setCurrentUri(ROOTS[key].dir.uri);
  }

  function goUp() {
    if (isSameDir(currentUri, rootUri)) return;
    setCurrentUri(parentUri(currentUri));
  }

  function openItem(item) {
    if (item.isDirectory) {
      setCurrentUri(item.uri);
    } else if (isTextFile(item.name)) {
      router.push({ pathname: '/file', params: { uri: uriParam(item.uri) } });
    } else {
      showInfo(item);
    }
  }

  function showInfo(item) {
    router.push({ pathname: '/info', params: { uri: uriParam(item.uri), dir: item.isDirectory ? '1' : '0' } });
  }

  function confirmDelete(item) {
    const what = item.isDirectory ? 'папку' : 'файл';
    const extra = item.isDirectory && item.count > 0 ? `\nУсередині ${item.count} об'єкт(ів), їх теж буде видалено.` : '';
    Alert.alert(`Видалити ${what}?`, `«${item.name}» буде видалено без можливості відновлення.${extra}`, [
      { text: 'Скасувати', style: 'cancel' },
      {
        text: 'Видалити',
        style: 'destructive',
        onPress: () => {
          try {
            deleteEntry(item.uri, item.isDirectory);
            refresh();
          } catch (e) {
            Alert.alert('Помилка', e.message);
          }
        },
      },
    ]);
  }

  function create(type) {
    router.push({ pathname: '/create', params: { dir: uriParam(currentUri), type, place: crumbs.map((crumb) => crumb.label).join(' / ') } });
  }

  const folders = items.filter((item) => item.isDirectory).length;

  return (
    <FlatList
      data={items}
      keyExtractor={(item) => item.uri}
      contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 24 }]}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      ListHeaderComponent={
        <View style={styles.header}>
          <StorageCard stats={stats} />
          <Chips options={ROOT_OPTIONS} value={rootKey} onChange={changeRoot} />
          <Breadcrumb crumbs={crumbs} onNavigate={setCurrentUri} onUp={goUp} />
          <View style={styles.actions}>
            <Button title="Нова папка" icon="folder-open-outline" variant="secondary" onPress={() => create('folder')} style={styles.flex} />
            <Button title="Новий .txt" icon="document-text-outline" onPress={() => create('file')} style={styles.flex} />
          </View>
          <Text style={styles.summary}>
            Папок: {folders} · Файлів: {items.length - folders}
          </Text>
        </View>
      }
      ListEmptyComponent={
        <View style={styles.empty}>
          <Ionicons name={error ? 'alert-circle-outline' : 'folder-open-outline'} size={48} color={Colors.muted} />
          <Text style={styles.emptyText}>{error ?? 'Папка порожня'}</Text>
        </View>
      }
      renderItem={({ item }) => (
        <FileRow
          item={item}
          onPress={() => openItem(item)}
          onInfo={() => showInfo(item)}
          onDelete={() => confirmDelete(item)}
        />
      )}
    />
  );
}

const styles = StyleSheet.create({
  content: { padding: 16 },
  header: { gap: 14, marginBottom: 12 },
  actions: { flexDirection: 'row', gap: 10 },
  flex: { flex: 1 },
  summary: { fontSize: 13, color: Colors.muted },
  separator: { height: 8 },
  empty: { alignItems: 'center', gap: 8, paddingVertical: 40 },
  emptyText: { fontSize: 15, color: Colors.muted },
});
