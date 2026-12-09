import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet } from 'react-native';

export const SaveButton = ({ saved, onPress }) => {
  return (
    <Pressable
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      onPress={onPress}
      hitSlop={12}
      accessibilityRole="button"
      accessibilityLabel={saved ? 'Kaydedilenlerden çıkar' : 'Kişiyi kaydet'}
      accessibilityState={{ selected: saved }}
    >
      <Ionicons name={saved ? 'bookmark' : 'bookmark-outline'} size={24} color="#2563eb" />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    padding: 4,
  },
  pressed: {
    opacity: 0.6,
  },
});
