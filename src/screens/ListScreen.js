import { useCallback, useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { ContactRow } from '../components/ContactRow';
import { ErrorState } from '../components/ErrorState';
import { LoadingState } from '../components/LoadingState';
import { SearchBar } from '../components/SearchBar';
import { useContacts } from '../hooks/useContacts';
import { filterContacts } from '../utils/filterContacts';

const keyExtractor = (item) => item.login.uuid;

const Separator = () => <View style={styles.separator} />;

export const ListScreen = ({ navigation }) => {
  const { contacts, loading, error, retry } = useContacts();
  const [query, setQuery] = useState('');

  const filteredContacts = useMemo(() => filterContacts(contacts, query), [contacts, query]);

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

  const trimmedQuery = query.trim();
  const emptyMessage = trimmedQuery
    ? `“${trimmedQuery}” için kişi bulunamadı.`
    : 'Gösterilecek kişi yok.';

  return (
    <View style={styles.container}>
      <SearchBar value={query} onChangeText={setQuery} />
      <FlatList
        data={filteredContacts}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        ItemSeparatorComponent={Separator}
        ListEmptyComponent={<Text style={styles.empty}>{emptyMessage}</Text>}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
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
    paddingHorizontal: 32,
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
  },
});
