import { memo } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

export const ContactRow = memo(({ contact, onPress }) => {
  const fullName = `${contact.name.first} ${contact.name.last}`;

  return (
    <Pressable
      style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
      onPress={() => onPress(contact)}
      accessibilityRole="button"
      accessibilityLabel={`${fullName}, ${contact.location.city}`}
    >
      <Image source={{ uri: contact.picture.thumbnail }} style={styles.avatar} />
      <View style={styles.texts}>
        <Text style={styles.name}>{fullName}</Text>
        <Text style={styles.city}>{contact.location.city}</Text>
      </View>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 64,
    paddingVertical: 8,
    paddingHorizontal: 16,
    gap: 12,
    backgroundColor: '#fff',
  },
  rowPressed: {
    backgroundColor: '#f3f4f6',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#e5e7eb',
  },
  texts: {
    flex: 1,
    gap: 2,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111',
  },
  city: {
    fontSize: 14,
    color: '#6b7280',
  },
});
