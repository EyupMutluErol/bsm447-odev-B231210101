import { useCallback } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { ContactRow } from '../components/ContactRow';
import { ErrorState } from '../components/ErrorState';
import { LoadingState } from '../components/LoadingState';
import { useContacts } from '../hooks/useContacts';

const keyExtractor = (item) => item.login.uuid;

const Separator = () => <View style={styles.separator} />;

const EmptyList = () => <Text style={styles.empty}>Gösterilecek kişi yok.</Text>;

export const ListScreen = ({ navigation }) => {
  const { contacts, loading, error, retry } = useContacts();

  const openDetail = useCallback(
    (contact) => {
      navigation.navigate('Detail', { contact });
    },
    [navigation]
  );

  const renderItem = useCallback(
    ({ item }) => <ContactRow contact={item} onPress={openDetail} />,
    [openDetail]
  );

  if (loading) {
    return <LoadingState />;
  }

  if (error) {
    return <ErrorState onRetry={retry} />;
  }

  return (
    <FlatList
      style={styles.list}
      data={contacts}
      keyExtractor={keyExtractor}
      renderItem={renderItem}
      ItemSeparatorComponent={Separator}
      ListEmptyComponent={EmptyList}
    />
  );
};

const styles = StyleSheet.create({
  list: {
    flex: 1,
    backgroundColor: '#fff',
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    marginLeft: 76,
    backgroundColor: '#e5e7eb',
  },
  empty: {
    marginTop: 32,
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
  },
});
