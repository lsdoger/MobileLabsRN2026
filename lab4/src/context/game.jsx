import { createContext, useCallback, useContext, useMemo, useState } from 'react';

import { SCORE } from '@/constants/theme';
import { buildTasks } from '@/data/tasks';

const INITIAL_STATS = {
  singleTaps: 0,
  doubleTaps: 0,
  longPressDone: false,
  panDone: false,
  flingRightDone: false,
  flingLeftDone: false,
  pinchDone: false,
  comboDone: false,
};

const GameContext = createContext(null);

export function GameProvider({ children }) {
  const [score, setScore] = useState(0);
  const [lastAction, setLastAction] = useState('Торкніться сфери, щоб почати гру!');
  const [stats, setStats] = useState(INITIAL_STATS);
  const [vibrationEnabled, setVibrationEnabled] = useState(true);
  const [showGestureHints, setShowGestureHints] = useState(true);

  const registerSingleTap = useCallback(() => {
    setScore((prev) => prev + SCORE.tap);
    setStats((prev) => ({ ...prev, singleTaps: prev.singleTaps + 1 }));
    setLastAction(`+${SCORE.tap} очко · Одиночний клік (Tap)`);
  }, []);

  const registerDoubleTap = useCallback(() => {
    setScore((prev) => prev + SCORE.doubleTap);
    setStats((prev) => ({ ...prev, doubleTaps: prev.doubleTaps + 1 }));
    setLastAction(`+${SCORE.doubleTap} очки · Подвійний клік (Double Tap)`);
  }, []);

  const registerLongPress = useCallback(() => {
    setScore((prev) => prev + SCORE.longPress);
    setStats((prev) => ({ ...prev, longPressDone: true }));
    setLastAction(`+${SCORE.longPress} бонусних очок · Утримання 3 с (Long Press)`);
  }, []);

  const registerPan = useCallback(() => {
    setStats((prev) => ({ ...prev, panDone: true }));
    setLastAction('Об’єкт переміщено (Pan)');
  }, []);

  const registerFling = useCallback((direction) => {
    const randomBonus = Math.floor(Math.random() * (SCORE.flingMax - SCORE.flingMin + 1)) + SCORE.flingMin;
    setScore((prev) => prev + randomBonus);
    setStats((prev) => ({
      ...prev,
      flingRightDone: direction === 'right' ? true : prev.flingRightDone,
      flingLeftDone: direction === 'left' ? true : prev.flingLeftDone,
    }));
    const dirLabel = direction === 'right' ? 'вправо' : 'вліво';
    setLastAction(`+${randomBonus} очок · Швидкий свайп ${dirLabel} (Fling)`);
  }, []);

  const registerPinch = useCallback(() => {
    setScore((prev) => prev + SCORE.pinch);
    setStats((prev) => ({ ...prev, pinchDone: true }));
    setLastAction(`+${SCORE.pinch} бонусних очок · Масштабування (Pinch)`);
  }, []);

  const registerComboPanPinch = useCallback(() => {
    setStats((prev) => {
      if (prev.comboDone) return prev;
      setScore((value) => value + SCORE.combo);
      setLastAction(`+${SCORE.combo} очок · КОМБО: перетягування + масштабування!`);
      return { ...prev, comboDone: true, panDone: true, pinchDone: true };
    });
  }, []);

  const resetProgress = useCallback(() => {
    setScore(0);
    setStats(INITIAL_STATS);
    setLastAction('Прогрес скинуто. Починаємо заново!');
  }, []);

  const tasks = useMemo(() => buildTasks(stats, score), [stats, score]);

  const value = useMemo(
    () => ({
      score,
      lastAction,
      stats,
      tasks,
      vibrationEnabled,
      showGestureHints,
      setVibrationEnabled,
      setShowGestureHints,
      registerSingleTap,
      registerDoubleTap,
      registerLongPress,
      registerPan,
      registerFling,
      registerPinch,
      registerComboPanPinch,
      resetProgress,
    }),
    [
      score,
      lastAction,
      stats,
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
      resetProgress,
    ]
  );

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame потрібно викликати всередині GameProvider');
  return ctx;
}
