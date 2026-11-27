import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, Text } from 'react-native';

import { Colors } from '@/constants/theme';

const VARIANTS = {
  primary: { background: Colors.blue, color: '#fff' },
  secondary: { background: Colors.blueSoft, color: Colors.blue },
  danger: { background: Colors.redSoft, color: Colors.red },
  success: { background: Colors.green, color: '#fff' },
};

export default function Button({ title, icon, onPress, variant = 'primary', disabled, style }) {
  const colors = VARIANTS[variant];
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: colors.background },
        (pressed || disabled) && styles.dim,
        style,
      ]}>
      {icon ? <Ionicons name={icon} size={18} color={colors.color} /> : null}
      <Text style={[styles.text, { color: colors.color }]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 13,
    paddingHorizontal: 16,
    borderRadius: 14,
  },
  dim: { opacity: 0.6 },
  text: { fontSize: 15, fontWeight: '700' },
});
