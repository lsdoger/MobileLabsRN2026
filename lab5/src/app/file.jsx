import Ionicons from '@expo/vector-icons/Ionicons';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Button from '@/components/button';
import { Colors } from '@/constants/theme';
import { formatDate, formatSize, getEntryInfo, readTextFile, uriParam, writeTextFile } from '@/utils/fs';

export default function FileScreen() {
  const { uri } = useLocalSearchParams();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [info, setInfo] = useState(() => getEntryInfo(uri, false));
  const [saved, setSaved] = useState(null);
  const [draft, setDraft] = useState('');
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    readTextFile(uri)
      .then((text) => {
        setSaved(text);
        setDraft(text);
      })
      .catch((e) => Alert.alert('Не вдалося прочитати файл', e.message));
  }, [uri]);

  const dirty = editing && draft !== saved;

  function save() {
    try {
      writeTextFile(uri, draft);
      setSaved(draft);
      setInfo(getEntryInfo(uri, false));
      setEditing(false);
    } catch (e) {
      Alert.alert('Не вдалося зберегти', e.message);
    }
  }

  function cancel() {
    setDraft(saved);
    setEditing(false);
  }

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Stack.Screen
        options={{
          title: info.name,
          headerRight: () => (
            <Pressable
              hitSlop={8}
              onPress={() => router.push({ pathname: '/info', params: { uri: uriParam(uri), dir: '0' } })}>
              <Ionicons name="information-circle-outline" size={24} color={Colors.blue} />
            </Pressable>
          ),
        }}
      />

      <View style={styles.meta}>
        <View style={[styles.badge, editing ? styles.badgeEdit : styles.badgeView]}>
          <Ionicons name={editing ? 'create' : 'eye'} size={13} color={editing ? Colors.orange : Colors.green} />
          <Text style={[styles.badgeText, { color: editing ? Colors.orange : Colors.green }]}>
            {editing ? 'Редагування' : 'Перегляд'}
          </Text>
        </View>
        <Text style={styles.metaText}>
          {formatSize(info.size)} · {formatDate(info.modificationTime)}
        </Text>
      </View>

      {saved === null ? (
        <ActivityIndicator style={styles.flex} color={Colors.blue} />
      ) : editing ? (
        <TextInput
          value={draft}
          onChangeText={setDraft}
          multiline
          autoFocus
          textAlignVertical="top"
          style={[styles.editor, styles.flex]}
        />
      ) : (
        <ScrollView style={styles.flex} contentContainerStyle={styles.viewer}>
          <Text selectable style={[styles.text, !saved && styles.placeholder]}>
            {saved || 'Файл порожній'}
          </Text>
        </ScrollView>
      )}

      <View style={[styles.buttons, { paddingBottom: insets.bottom + 12 }]}>
        {editing ? (
          <>
            <Button title="Скасувати" variant="secondary" onPress={cancel} style={styles.flex} />
            <Button title="Зберегти" icon="save-outline" variant="success" onPress={save} disabled={!dirty} style={styles.flex} />
          </>
        ) : (
          <Button title="Редагувати" icon="create-outline" onPress={() => setEditing(true)} disabled={saved === null} style={styles.flex} />
        )}
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  meta: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 16, paddingTop: 14 },
  badge: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 99 },
  badgeView: { backgroundColor: Colors.greenSoft },
  badgeEdit: { backgroundColor: Colors.orangeSoft },
  badgeText: { fontSize: 12, fontWeight: '700' },
  metaText: { fontSize: 12, color: Colors.muted },
  viewer: { margin: 16, padding: 16, borderRadius: 14, backgroundColor: Colors.card, borderWidth: 1, borderColor: Colors.border },
  text: { fontSize: 15, lineHeight: 22, color: Colors.text },
  placeholder: { color: Colors.muted, fontStyle: 'italic' },
  editor: {
    margin: 16,
    padding: 16,
    borderRadius: 14,
    backgroundColor: Colors.card,
    borderWidth: 2,
    borderColor: Colors.orange,
    fontSize: 15,
    lineHeight: 22,
    color: Colors.text,
  },
  buttons: { flexDirection: 'row', gap: 10, paddingHorizontal: 16, paddingTop: 4 },
});
