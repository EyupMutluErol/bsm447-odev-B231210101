import { useCallback, useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { AgeFilter } from '../components/AgeFilter';
import { ContactRow } from '../components/ContactRow';
import { ErrorState } from '../components/ErrorState';
import { LoadingState } from '../components/LoadingState';
import { SearchBar } from '../components/SearchBar';
import { useContacts } from '../hooks/useContacts';
import { filterContacts } from '../utils/filterContacts';

const keyExtractor = (item) => item.login.uuid;

const Separator = () => <View style={styles.separator} />;

const getEmptyMessage = (query, ageGroup) => {
  const trimmedQuery = query.trim();
  if (trimmedQuery) {
    return `“${trimmedQuery}” için kişi bulunamadı.`;
  }
  if (ageGroup !== 'all') {
    return 'Bu yaş aralığında kişi bulunamadı.';
  }
  return 'Gösterilecek kişi yok.';
};

export const ListScreen = ({ navigation }) => {
  const { contacts, loading, error, retry } = useContacts();
  const [query, setQuery] = useState('');
  const [ageGroup, setAgeGroup] = useState('all');

  const filteredContacts = useMemo(
    () => filterContacts(contacts, query, ageGroup),
    [contacts, query, ageGroup]
  );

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
    <View style={styles.container}>
      <SearchBar value={query} onChangeText={setQuery} />
      <AgeFilter selected={ageGroup} onSelect={setAgeGroup} />
      <FlatList
        data={filteredContacts}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        ItemSeparatorComponent={Separator}
        ListEmptyComponent={<Text style={styles.empty}>{getEmptyMessage(query, ageGroup)}</Text>}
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
