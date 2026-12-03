import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

export const LoadingState = () => {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#2563eb" />
      <Text style={styles.text}>Kişiler yükleniyor…</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    backgroundColor: '#fff',
  },
  text: {
    fontSize: 16,
    color: '#6b7280',
  },
});
