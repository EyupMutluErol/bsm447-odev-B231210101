import { Image, StyleSheet, Text, View } from 'react-native';

export const DetailScreen = ({ route }) => {
  const { contact } = route.params;
  const fullName = `${contact.name.first} ${contact.name.last}`;

  return (
    <View style={styles.container}>
      <Image source={{ uri: contact.picture.large }} style={styles.photo} />
      <Text style={styles.name}>{fullName}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 32,
    gap: 16,
    backgroundColor: '#fff',
  },
  photo: {
    width: 128,
    height: 128,
    borderRadius: 64,
    backgroundColor: '#e5e7eb',
  },
  name: {
    fontSize: 22,
    fontWeight: '600',
    color: '#111',
  },
});
