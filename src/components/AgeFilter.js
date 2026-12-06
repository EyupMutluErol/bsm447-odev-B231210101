import { Pressable, StyleSheet, Text, View } from 'react-native';
import { AGE_GROUPS } from '../utils/filterContacts';

export const AgeFilter = ({ selected, onSelect }) => {
  return (
    <View style={styles.row}>
      {AGE_GROUPS.map((group) => {
        const isSelected = group.key === selected;
        return (
          <Pressable
            key={group.key}
            style={[styles.chip, isSelected && styles.chipSelected]}
            onPress={() => onSelect(group.key)}
            accessibilityRole="button"
            accessibilityLabel={`Yaş: ${group.label}`}
            accessibilityState={{ selected: isSelected }}
          >
            <Text style={[styles.chipText, isSelected && styles.chipTextSelected]}>
              {group.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  chip: {
    flex: 1,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 22,
    backgroundColor: '#f3f4f6',
  },
  chipSelected: {
    backgroundColor: '#2563eb',
  },
  chipText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#374151',
  },
  chipTextSelected: {
    fontWeight: '600',
    color: '#fff',
  },
});
