import { useCallback, useMemo } from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { ContactRow } from '../components/ContactRow';
import { EmptyState } from '../components/EmptyState';
import { ListSeparator } from '../components/ListSeparator';
import { useSavedContacts } from '../context/SavedContactsContext';

const keyExtractor = (item) => item.login.uuid;

export const SavedScreen = ({ navigation }) => {
  const { savedContacts, loaded } = useSavedContacts();

  const newestFirst = useMemo(() => [...savedContacts].reverse(), [savedContacts]);

  const openDetail = useCallback(
    (contact) => {
      navigation.navigate('Detail', { contact });
    },
    [navigation]
  );

  const goToList = useCallback(() => {
    navigation.navigate('List');
  }, [navigation]);

  const renderItem = useCallback(
    ({ item }) => <ContactRow contact={item} onPress={openDetail} />,
    [openDetail]
  );

  if (!loaded) {
    return null;
  }

  if (savedContacts.length === 0) {
    return (
      <EmptyState
        icon="bookmark-outline"
        title="Henüz kaydedilen kişi yok"
        message="Bir kişinin detayında sağ üstteki yer imine dokunarak kaydedebilirsiniz."
        actionLabel="Rehbere git"
        onAction={goToList}
      />
    );
  }

  return (
    <FlatList
      style={styles.list}
      data={newestFirst}
      keyExtractor={keyExtractor}
      renderItem={renderItem}
      ItemSeparatorComponent={ListSeparator}
    />
  );
};

const styles = StyleSheet.create({
  list: {
    flex: 1,
    backgroundColor: '#fff',
  },
});
