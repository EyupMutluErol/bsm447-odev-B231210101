import { useCallback } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { ContactRow } from '../components/ContactRow';
import { useContacts } from '../hooks/useContacts';

const keyExtractor = (item) => item.login.uuid;

const Separator = () => <View style={styles.separator} />;

export const ListScreen = ({ navigation }) => {
  const { contacts } = useContacts();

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

  return (
    <FlatList
      style={styles.list}
      data={contacts}
      keyExtractor={keyExtractor}
      renderItem={renderItem}
      ItemSeparatorComponent={Separator}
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
});
