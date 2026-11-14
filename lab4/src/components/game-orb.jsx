import Ionicons from '@expo/vector-icons/Ionicons';
import { useEffect, useRef, useState } from 'react';
import { Platform, StyleSheet, Text, Vibration, View } from 'react-native';
import { Directions, Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { Colors, HOLD_DURATION } from '@/constants/theme';

export default function GameOrb({
  vibrationEnabled,
  onSingleTap,
  onDoubleTap,
  onLongPress,
  onPan,
  onFling,
  onPinch,
  onCombo,
}) {
  const [holding, setHolding] = useState(false);

  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const savedX = useSharedValue(0);
  const savedY = useSharedValue(0);
  const scale = useSharedValue(1);
  const savedScale = useSharedValue(1);

  const panning = useRef(false);
  const pinching = useRef(false);
  const orbRef = useRef(null);

  const haptic = (ms = 25) => {
    if (vibrationEnabled) Vibration.vibrate(ms);
  };

  // На ноутбуці pinch тачпада браузер надсилає як wheel із ctrlKey,
  // тому у web-версії обробляємо його як масштабування (Pinch)
  useEffect(() => {
    if (Platform.OS !== 'web') return undefined;
    const node = orbRef.current;
    if (!node?.addEventListener) return undefined;

    let lastPinchAt = 0;
    const handleWheel = (event) => {
      if (!event.ctrlKey && !event.metaKey) return;
      event.preventDefault();
      scale.value = Math.max(0.65, Math.min(1.85, scale.value * (event.deltaY > 0 ? 0.97 : 1.03)));
      const now = Date.now();
      if (now - lastPinchAt < 400) return;
      lastPinchAt = now;
      savedScale.value = scale.value;
      if (vibrationEnabled) Vibration.vibrate(45);
      onPinch();
    };

    node.addEventListener('wheel', handleWheel, { passive: false });
    return () => node.removeEventListener('wheel', handleWheel);
  }, [onPinch, savedScale, scale, vibrationEnabled]);

  // Одиночний клік (+1 очко), подвійний клік (+2 очки)
  const singleTap = Gesture.Tap()
    .maxDuration(250)
    .runOnJS(true)
    .onEnd((_event, success) => {
      if (!success) return;
      haptic(15);
      scale.value = withSequence(withTiming(savedScale.value * 0.92, { duration: 75 }), withSpring(savedScale.value));
      onSingleTap();
    });

  const doubleTap = Gesture.Tap()
    .numberOfTaps(2)
    .maxDuration(250)
    .runOnJS(true)
    .onEnd((_event, success) => {
      if (!success) return;
      haptic(35);
      scale.value = withSequence(withTiming(savedScale.value * 1.16, { duration: 100 }), withSpring(savedScale.value));
      onDoubleTap();
    });

  // Подвійний клік має пріоритет над одиночним
  const taps = Gesture.Exclusive(doubleTap, singleTap);

  // Утримання 3 секунди (+15 очок)
  const longPress = Gesture.LongPress()
    .minDuration(HOLD_DURATION)
    .maxDistance(20)
    .runOnJS(true)
    .onBegin(() => setHolding(true))
    .onStart(() => {
      haptic(80);
      scale.value = withSequence(withTiming(savedScale.value * 1.22, { duration: 140 }), withSpring(savedScale.value));
      onLongPress();
    })
    .onFinalize(() => setHolding(false));

  // Перетягування об'єкта (Pan)
  const pan = Gesture.Pan()
    .minDistance(15)
    .runOnJS(true)
    .onStart(() => {
      panning.current = true;
    })
    .onUpdate((event) => {
      translateX.value = savedX.value + event.translationX;
      translateY.value = savedY.value + event.translationY;
      if (pinching.current) onCombo();
    })
    .onEnd((event) => {
      panning.current = false;
      const clampedX = Math.max(-120, Math.min(120, savedX.value + event.translationX));
      const clampedY = Math.max(-150, Math.min(150, savedY.value + event.translationY));
      savedX.value = clampedX;
      savedY.value = clampedY;
      translateX.value = withSpring(clampedX);
      translateY.value = withSpring(clampedY);

      if (Math.hypot(event.translationX, event.translationY) > 25) {
        haptic(20);
        onPan();
      }
    });

  // Швидкі свайпи вліво та вправо (Fling)
  const flingRight = Gesture.Fling()
    .direction(Directions.RIGHT)
    .runOnJS(true)
    .onStart(() => {
      haptic(40);
      translateX.value = withSequence(
        withTiming(savedX.value + 45, { duration: 110 }),
        withSpring(savedX.value)
      );
      onFling('right');
    });

  const flingLeft = Gesture.Fling()
    .direction(Directions.LEFT)
    .runOnJS(true)
    .onStart(() => {
      haptic(40);
      translateX.value = withSequence(
        withTiming(savedX.value - 45, { duration: 110 }),
        withSpring(savedX.value)
      );
      onFling('left');
    });

  // Масштабування двома пальцями (Pinch)
  const pinch = Gesture.Pinch()
    .runOnJS(true)
    .onStart(() => {
      pinching.current = true;
    })
    .onUpdate((event) => {
      scale.value = Math.max(0.65, Math.min(1.85, savedScale.value * event.scale));
      if (panning.current) onCombo();
    })
    .onEnd(() => {
      pinching.current = false;
      if (Math.abs(scale.value - savedScale.value) > 0.1) {
        haptic(45);
        savedScale.value = scale.value;
        onPinch();
      }
    });

  // Усі жести працюють на одному елементі одночасно
  const composedGesture = Gesture.Simultaneous(pinch, pan, flingRight, flingLeft, longPress, taps);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { scale: scale.value },
    ],
  }));

  return (
    <View style={styles.wrap}>
      <View style={styles.rings}>
        <View style={styles.ringOuter} />
        <View style={styles.ringInner} />
      </View>
      <GestureDetector gesture={composedGesture}>
        <Animated.View ref={orbRef} style={[styles.orb, holding && styles.orbHolding, animatedStyle]}>
          <View style={styles.orbInner}>
            <Ionicons name={holding ? 'hourglass' : 'flash'} size={42} color="#fff" />
            <Text style={styles.orbLabel}>{holding ? 'УТРИМАННЯ…' : 'CLICKER'}</Text>
          </View>
        </Animated.View>
      </GestureDetector>
      <Text style={styles.help}>Клікніть, свайпніть, затисніть або масштабуйте сферу</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', justifyContent: 'center', gap: 18, paddingVertical: 8 },
  rings: { position: 'absolute', alignItems: 'center', justifyContent: 'center' },
  ringOuter: { width: 232, height: 232, borderRadius: 116, backgroundColor: Colors.blueSoft },
  ringInner: { position: 'absolute', width: 204, height: 204, borderRadius: 102, backgroundColor: '#D8E3F4' },
  orb: {
    width: 172,
    height: 172,
    borderRadius: 86,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.blue,
    borderWidth: 6,
    borderColor: '#fff',
    shadowColor: Colors.blue,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.28,
    shadowRadius: 16,
    elevation: 6,
  },
  orbHolding: { backgroundColor: Colors.orange, shadowColor: Colors.orange },
  orbInner: { alignItems: 'center', gap: 4 },
  orbLabel: { color: '#fff', fontSize: 12, fontWeight: '800', letterSpacing: 1 },
  help: { paddingHorizontal: 24, textAlign: 'center', fontSize: 12, color: Colors.muted },
});
