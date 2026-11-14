import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import SettingRow from '@/components/setting-row';
import StatTile from '@/components/stat-tile';
import { Colors, Student } from '@/constants/theme';
import { useGame } from '@/context/game';
import { confirm } from '@/utils/confirm';

function AboutRow({ icon, text, last }) {
  return (
    <View style={[styles.aboutRow, !last && styles.aboutBorder]}>
      <Ionicons name={icon} size={18} color={Colors.blue} />
      <Text style={styles.aboutText}>{text}</Text>
    </View>
  );
}

export default function SettingsScreen() {
  const {
    score,
    stats,
    tasks,
    vibrationEnabled,
    showGestureHints,
    setVibrationEnabled,
    setShowGestureHints,
    resetProgress,
  } = useGame();

  const completed = tasks.filter((task) => task.completed).length;

  const handleReset = () => {
    confirm(
      'Скидання прогресу',
      'Ви впевнені, що хочете обнулити рахунок та статус усіх завдань?',
      'Скинути',
      resetProgress
    );
  };

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content}>
      <Text style={styles.section}>Параметри додатку</Text>
      <View style={styles.card}>
        <SettingRow
          icon="phone-portrait-outline"
          color={Colors.blue}
          title="Вібрація при жестах"
          description="Тактильний відгук при розпізнаванні"
          value={vibrationEnabled}
          onValueChange={setVibrationEnabled}
        />
        <SettingRow
          icon="eye-outline"
          color={Colors.purple}
          title="Підказки жестів на екрані"
          description="Показувати панель із балами за жести"
          value={showGestureHints}
          onValueChange={setShowGestureHints}
          last
        />
      </View>

      <Text style={styles.section}>Загальна статистика</Text>
      <View style={styles.grid}>
        <StatTile icon="trophy" color={Colors.blue} label="Поточні очки" value={score} />
        <StatTile icon="hand-left" color={Colors.green} label="Одиночних кліків" value={stats.singleTaps} />
        <StatTile icon="copy" color={Colors.purple} label="Подвійних кліків" value={stats.doubleTaps} />
        <StatTile icon="checkmark-done" color={Colors.orange} label="Виконано завдань" value={`${completed}/${tasks.length}`} />
      </View>

      <Text style={styles.section}>Про застосунок</Text>
      <View style={styles.card}>
        <AboutRow icon="person-circle-outline" text={Student} />
        <AboutRow icon="school-outline" text="Житомирська політехніка · ФІКТ" />
        <AboutRow icon="information-circle-outline" text="Версія 1.0.0 · Expo SDK 58" last />
      </View>

      <Pressable onPress={handleReset} style={({ pressed }) => [styles.reset, pressed && { opacity: 0.7 }]}>
        <Ionicons name="trash-outline" size={20} color={Colors.red} />
        <Text style={styles.resetText}>Скинути прогрес</Text>
      </Pressable>

      <Text style={styles.footer}>Лабораторна робота 4 · React Native</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: Colors.background },
  content: { padding: 16, paddingBottom: 24, gap: 10 },
  section: { marginTop: 4, fontSize: 15, fontWeight: '700', color: Colors.text },
  card: {
    paddingHorizontal: 14,
    borderRadius: 16,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 10 },
  aboutRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 12 },
  aboutBorder: { borderBottomWidth: 1, borderBottomColor: Colors.border },
  aboutText: { flex: 1, fontSize: 13, color: Colors.text },
  reset: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 4,
    padding: 14,
    borderRadius: 12,
    backgroundColor: Colors.redSoft,
  },
  resetText: { fontSize: 15, fontWeight: '700', color: Colors.red },
  footer: { marginTop: 6, textAlign: 'center', fontSize: 11, color: Colors.muted },
});
