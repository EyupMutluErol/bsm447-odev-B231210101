import { Pressable, StyleSheet, Text, View } from 'react-native';

export const ListScreen = ({ navigation }) => {
  const openSampleDetail = () => {
    navigation.navigate('Detail', { name: 'Örnek Kişi' });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Rehber</Text>
      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        onPress={openSampleDetail}
      >
        <Text style={styles.buttonText}>Detayı aç</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111',
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    backgroundColor: '#2563eb',
  },
  buttonPressed: {
    opacity: 0.8,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
});
