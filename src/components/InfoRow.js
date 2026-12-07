import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

export const InfoRow = ({ icon, label, value }) => {
  return (
    <View style={styles.row}>
      <Ionicons name={icon} size={20} color="#2563eb" style={styles.icon} />
      <View style={styles.texts}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value} selectable>
          {value}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  icon: {
    marginTop: 2,
  },
  texts: {
    flex: 1,
    gap: 2,
  },
  label: {
    fontSize: 13,
    color: '#6b7280',
  },
  value: {
    fontSize: 16,
    lineHeight: 22,
    color: '#111',
  },
});
