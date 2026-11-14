import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import GameOrb from '@/components/game-orb';
import HintCard from '@/components/hint-card';
import ScoreCard from '@/components/score-card';
import { Colors } from '@/constants/theme';
import { useGame } from '@/context/game';

export default function ClickerScreen() {
  const {
    score,
    lastAction,
    tasks,
    vibrationEnabled,
    showGestureHints,
    registerSingleTap,
    registerDoubleTap,
    registerLongPress,
    registerPan,
    registerFling,
    registerPinch,
    registerComboPanPinch,
  } = useGame();

  const [resetKey, setResetKey] = useState(0);
  const completed = tasks.filter((task) => task.completed).length;

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content}>
      <ScoreCard
        score={score}
        completed={completed}
        total={tasks.length}
        onCenter={() => setResetKey((value) => value + 1)}
      />

      <View style={styles.status}>
        <View style={styles.statusIcon}>
          <Ionicons name="sparkles" size={18} color={Colors.orange} />
        </View>
        <View style={styles.statusBody}>
          <Text style={styles.statusLabel}>Остання дія</Text>
          <Text style={styles.statusText}>{lastAction}</Text>
        </View>
      </View>

      <View style={styles.arena}>
        <GameOrb
          key={resetKey}
          vibrationEnabled={vibrationEnabled}
          onSingleTap={registerSingleTap}
          onDoubleTap={registerDoubleTap}
          onLongPress={registerLongPress}
          onPan={registerPan}
          onFling={registerFling}
          onPinch={registerPinch}
          onCombo={registerComboPanPinch}
        />
      </View>

      {showGestureHints ? <HintCard /> : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: Colors.background },
  content: { flexGrow: 1, padding: 16, gap: 12 },
  status: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 12,
    borderRadius: 14,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    borderLeftWidth: 4,
    borderLeftColor: Colors.orange,
  },
  statusIcon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.orangeSoft,
  },
  statusBody: { flex: 1, gap: 2 },
  statusLabel: { fontSize: 11, fontWeight: '700', letterSpacing: 0.5, color: Colors.muted },
  statusText: { fontSize: 13, fontWeight: '600', color: Colors.text },
  arena: { flexGrow: 1, minHeight: 300, alignItems: 'center', justifyContent: 'center' },
});
