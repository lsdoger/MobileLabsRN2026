import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Colors } from '@/constants/theme';

// Власний хедер для screenOptions.header: заголовок по центру та дії праворуч
export default function AppHeader({ navigation, options, route, back }) {
  const insets = useSafeAreaInsets();
  const title = options.title ?? route.name;

  return (
    <View style={[styles.header, { paddingTop: insets.top }]}>
      <View style={styles.side}>
        {back ? (
          <Pressable onPress={navigation.goBack} hitSlop={8} style={styles.back}>
            <Ionicons name="chevron-back" size={26} color={Colors.blue} />
          </Pressable>
        ) : null}
      </View>
      <Text style={styles.title} numberOfLines={1}>{title}</Text>
      <View style={[styles.side, styles.right]}>{options.headerRight?.({ tintColor: Colors.text })}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingBottom: 10,
    backgroundColor: Colors.card,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  side: { minWidth: 64, minHeight: 44, justifyContent: 'center' },
  right: { alignItems: 'flex-end', paddingRight: 8 },
  back: { padding: 6 },
  title: { flex: 1, textAlign: 'center', fontSize: 18, fontWeight: '700', color: Colors.text },
});
