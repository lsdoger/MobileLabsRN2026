import Ionicons from '@expo/vector-icons/Ionicons';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Button from '@/components/button';
import { Colors } from '@/constants/theme';
import { createFolder, createTextFile, validateName } from '@/utils/fs';

export default function CreateScreen() {
  const { dir, type, place } = useLocalSearchParams();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const isFile = type === 'file';
  const [name, setName] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState(null);

  function submit() {
    const validation = validateName(name);
    if (validation) {
      setError(validation);
      return;
    }
    try {
      if (isFile) createTextFile(dir, name, content);
      else createFolder(dir, name);
      router.back();
    } catch (e) {
      setError(e.message);
    }
  }


  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Stack.Screen options={{ title: isFile ? 'Новий файл' : 'Нова папка' }} />
      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 24 }]} keyboardShouldPersistTaps="handled">
        <View style={styles.location}>
          <Ionicons name="folder" size={18} color={Colors.yellow} />
          <Text style={styles.locationText} numberOfLines={1}>Буде створено в: {place}</Text>
        </View>

        <Text style={styles.label}>{isFile ? 'Назва файлу' : 'Назва папки'}</Text>
        <View style={styles.nameRow}>
          <TextInput
            value={name}
            onChangeText={(text) => {
              setName(text);
              setError(null);
            }}
            placeholder={isFile ? 'наприклад, нотатки' : 'наприклад, Фото'}
            placeholderTextColor={Colors.muted}
            autoFocus
            autoCapitalize="none"
            style={[styles.input, styles.flex]}
          />
          {isFile ? <Text style={styles.ext}>.txt</Text> : null}
        </View>

        {isFile ? (
          <>
            <Text style={styles.label}>Початковий вміст</Text>
            <TextInput
              value={content}
              onChangeText={setContent}
              placeholder="Текст файлу…"
              placeholderTextColor={Colors.muted}
              multiline
              textAlignVertical="top"
              style={[styles.input, styles.textarea]}
            />
          </>
        ) : null}

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <View style={styles.buttons}>
          <Button title="Скасувати" variant="secondary" onPress={() => router.back()} style={styles.flex} />
          <Button title="Створити" icon="add" onPress={submit} style={styles.flex} />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { padding: 16, gap: 10 },
  location: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 12,
    borderRadius: 12,
    backgroundColor: Colors.yellowSoft,
    marginBottom: 6,
  },
  locationText: { flex: 1, fontSize: 14, color: Colors.text },
  label: { fontSize: 13, fontWeight: '700', color: Colors.muted, marginTop: 4 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  input: {
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.card,
    fontSize: 15,
    color: Colors.text,
  },
  ext: { fontSize: 15, fontWeight: '700', color: Colors.muted },
  textarea: { minHeight: 160 },
  error: { fontSize: 13, color: Colors.red },
  buttons: { flexDirection: 'row', gap: 10, marginTop: 10 },
});
