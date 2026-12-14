import { useLayoutEffect } from 'react';
import { Alert, Image, Linking, ScrollView, StyleSheet, Text, View } from 'react-native';
import { ActionButton } from '../components/ActionButton';
import { InfoRow } from '../components/InfoRow';
import { SaveButton } from '../components/SaveButton';
import { useSavedContacts } from '../context/SavedContactsContext';
import { getEmailUrl, getPhoneUrl } from '../utils/contactLinks';
import { formatAddress } from '../utils/formatAddress';

const Divider = () => <View style={styles.divider} />;

const openLink = async (url, errorTitle, errorMessage) => {
  try {
    await Linking.openURL(url);
  } catch {
    Alert.alert(errorTitle, errorMessage);
  }
};

export const DetailScreen = ({ route, navigation }) => {
  const { contact } = route.params;
  const fullName = `${contact.name.first} ${contact.name.last}`;
  const { isSaved, toggleSaved } = useSavedContacts();
  const saved = isSaved(contact.login.uuid);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => <SaveButton saved={saved} onPress={() => toggleSaved(contact)} />,
    });
  }, [navigation, saved, toggleSaved, contact]);

  const callContact = () => {
    openLink(
      getPhoneUrl(contact.cell),
      'Arama başlatılamadı',
      'Bu cihazda arama yapılamıyor olabilir.'
    );
  };

  const emailContact = () => {
    openLink(
      getEmailUrl(contact.email),
      'E-posta açılamadı',
      'Bu cihazda bir e-posta uygulaması bulunamadı.'
    );
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Image source={{ uri: contact.picture.large }} style={styles.photo} />
        <Text style={styles.name}>{fullName}</Text>
        <Text style={styles.subtitle}>
          {contact.dob.age} yaşında · {contact.location.city}
        </Text>
      </View>

      <View style={styles.actions}>
        <ActionButton
          icon="call"
          label="Ara"
          onPress={callContact}
          accessibilityLabel={`${fullName} kişisini ara`}
        />
        <ActionButton
          icon="mail"
          label="E-posta gönder"
          variant="secondary"
          onPress={emailContact}
          accessibilityLabel={`${fullName} kişisine e-posta gönder`}
        />
      </View>

      <View style={styles.actions}>
        <ActionButton
          icon={saved ? 'bookmark' : 'bookmark-outline'}
          label={saved ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
          variant={saved ? 'muted' : 'secondary'}
          onPress={() => toggleSaved(contact)}
          accessibilityLabel={saved ? 'Kaydedilenlerden çıkar' : 'Kişiyi kaydet'}
        />
      </View>

      <View style={styles.card}>
        <InfoRow icon="mail-outline" label="E-posta" value={contact.email} />
        <Divider />
        <InfoRow icon="call-outline" label="Telefon" value={contact.phone} />
        <Divider />
        <InfoRow icon="phone-portrait-outline" label="Cep" value={contact.cell} />
        <Divider />
        <InfoRow icon="calendar-outline" label="Yaş" value={String(contact.dob.age)} />
        <Divider />
        <InfoRow icon="location-outline" label="Adres" value={formatAddress(contact.location)} />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  content: {
    padding: 16,
    paddingBottom: 32,
    gap: 24,
  },
  header: {
    alignItems: 'center',
    gap: 4,
    paddingTop: 8,
  },
  photo: {
    width: 128,
    height: 128,
    borderRadius: 64,
    marginBottom: 12,
    backgroundColor: '#e5e7eb',
  },
  name: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    color: '#6b7280',
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
  },
  card: {
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#e5e7eb',
    backgroundColor: '#fff',
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    marginLeft: 48,
    backgroundColor: '#e5e7eb',
  },
});
