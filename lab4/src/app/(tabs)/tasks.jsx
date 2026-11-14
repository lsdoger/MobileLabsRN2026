import Ionicons from '@expo/vector-icons/Ionicons';
import { useCallback, useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';

import Chips from '@/components/chips';
import TaskCard from '@/components/task-card';
import { Colors, TASK_FILTERS } from '@/constants/theme';
import { useGame } from '@/context/game';

const keyExtractor = (item) => item.id;

export default function TasksScreen() {
  const { tasks } = useGame();
  const [filter, setFilter] = useState(TASK_FILTERS[0]);

  const completed = tasks.filter((task) => task.completed).length;
  const percent = Math.round((completed / tasks.length) * 100);

  const data = useMemo(
    () =>
      tasks.filter((task) => {
        if (filter === TASK_FILTERS[0]) return true;
        return filter === TASK_FILTERS[2] ? task.completed : !task.completed;
      }),
    [tasks, filter]
  );

  const renderItem = useCallback(({ item }) => <TaskCard item={item} />, []);

  return (
    <View style={styles.page}>
      <View style={styles.header}>
        <View style={styles.summary}>
          <View style={styles.summaryTop}>
            <View style={styles.summaryIcon}>
              <Ionicons name="checkmark-done-circle" size={26} color={Colors.green} />
            </View>
            <View style={styles.summaryBody}>
              <Text style={styles.summaryTitle}>Виконано {completed} з {tasks.length}</Text>
              <Text style={styles.summaryText}>Прогрес усіх завдань</Text>
            </View>
            <Text style={styles.percent}>{percent}%</Text>
          </View>
          <View style={styles.track}>
            <View style={[styles.fill, { width: `${percent}%` }]} />
          </View>
        </View>

        <Chips options={TASK_FILTERS} value={filter} onChange={setFilter} />
      </View>

      <FlatList
        data={data}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<Text style={styles.empty}>Завдань за цим фільтром немає</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: Colors.background },
  header: { paddingHorizontal: 16, paddingTop: 16, gap: 12 },
  summary: {
    padding: 14,
    gap: 10,
    borderRadius: 16,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  summaryTop: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  summaryIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.greenSoft,
  },
  summaryBody: { flex: 1, gap: 2 },
  summaryTitle: { fontSize: 15, fontWeight: '700', color: Colors.text },
  summaryText: { fontSize: 12, color: Colors.muted },
  percent: { fontSize: 20, fontWeight: '800', color: Colors.green },
  track: { height: 7, borderRadius: 99, backgroundColor: '#EEF1F5', overflow: 'hidden' },
  fill: { height: '100%', borderRadius: 99, backgroundColor: Colors.green },
  list: { padding: 16, paddingTop: 12, paddingBottom: 24, gap: 10 },
  empty: { marginTop: 32, textAlign: 'center', color: Colors.muted },
});
