import { StyleSheet, View } from 'react-native';

export const ListSeparator = () => <View style={styles.separator} />;

const styles = StyleSheet.create({
  separator: {
    height: StyleSheet.hairlineWidth,
    marginLeft: 76,
    backgroundColor: '#e5e7eb',
  },
});
