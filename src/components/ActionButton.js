import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text } from 'react-native';

export const ActionButton = ({ icon, label, onPress, accessibilityLabel, variant = 'primary' }) => {
  const isPrimary = variant === 'primary';
  const color = isPrimary ? '#fff' : '#2563eb';

  return (
    <Pressable
      style={({ pressed }) => [
        styles.button,
        isPrimary ? styles.primary : styles.secondary,
        pressed && styles.pressed,
      ]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
    >
      <Ionicons name={icon} size={20} color={color} />
      <Text
        style={[styles.label, { color }]}
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.85}
      >
        {label}
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    minHeight: 48,
    paddingHorizontal: 8,
    borderRadius: 10,
  },
  primary: {
    backgroundColor: '#2563eb',
  },
  secondary: {
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#bfdbfe',
    backgroundColor: '#eff6ff',
  },
  pressed: {
    opacity: 0.8,
  },
  label: {
    flexShrink: 1,
    fontSize: 15,
    fontWeight: '600',
  },
});
