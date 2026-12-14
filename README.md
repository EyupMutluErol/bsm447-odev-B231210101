# Rehber D

BSM447 Mobil Uygulama Geliştirme dönem ödevi.

| | |
|---|---|
| Öğrenci no | B231210101 |
| Konu | K31 Kişi Rehberi, varyant d |
| Ek kural | 5: yükleniyor göstergesi, hata mesajı ve "Tekrar dene" düğmesi |
| Kalıcı veri | AsyncStorage |

## APK

Derleme sayfası (Android telefonda açıp "Install" ile kurulur, QR kod da bu sayfada):
https://expo.dev/accounts/eyuperol1/projects/bsm447-odev-B231210101/builds/95a2787d-a3e5-4128-a166-1f95c233062b

## Ekran görüntüleri

<p>
  <img src="docs/screenshots/liste.jpg" width="250" alt="Rehber listesi">
  <img src="docs/screenshots/detay.jpg" width="250" alt="Kişi detayı">
  <img src="docs/screenshots/kaydedilenler.jpg" width="250" alt="Kaydedilenler">
</p>

Görüntüler iPhone'da Expo Go ile alındı; sağ alttaki dişli Expo Go'nun geliştirici düğmesidir, APK'da yoktur.

## Ekran kaydı

33 saniyelik kayıt: [docs/ekran-kaydi.mp4](docs/ekran-kaydi.mp4)

https://github.com/EyupMutluErol/bsm447-odev-B231210101/blob/main/docs/ekran-kaydi.mp4

## Veri kaynağı

Kişiler uygulama her açıldığında şu adresten çekilir:

```
https://randomuser.me/api/?results=30&nat=tr&seed=bsm447d
```

Seed sabit olduğu için her seferinde aynı 30 kişi gelir. Veri projeye kopyalanmaz. Her kişinin anahtarı `login.uuid` alanıdır.

## Özellikler

- **Rehber:** Her satırda küçük fotoğraf, ad soyad ve şehir. Liste FlatList ile çizilir, `keyExtractor` olarak `login.uuid` kullanılır.
- **Arama:** Ad soyad üzerinde büyük/küçük harfe duyarsız arama. Türkçe İ/ı ve I/i dönüşümleri doğru yapılır; örneğin "TANRIKULU" ve "tanrıkulu" aynı kişiyi bulur.
- **Yaş süzgeci:** Tümü, 18–30, 31–50 ve 51+ düğmeleri. Arama ile birlikte çalışır.
- **Detay:** Büyük fotoğraf, e-posta, telefon, cep, yaş ve adres (sokak, şehir, il, ülke). Başlıkta kişinin adı görünür.
- **Ara ve E-posta gönder:** `Linking.openURL` ile `tel:` ve `mailto:` adresleri açılır. Cihazda uygun uygulama yoksa uyarı gösterilir.
- **Kaydet / Çıkar:** Detay ekranındaki "Kaydet" düğmesi; kişi kaydedilince yazısı "Kaydedilenlerden çıkar" olur. Aynı iş sağ üstteki yer imi simgesiyle de yapılabilir.
- **Kaydedilenler:** Kaydedilen kişiler, en son kaydedilen en üstte. Liste boşken açıklama ve "Rehbere git" düğmesi gösterilir.
- **Ek kural 5:** Veri gelirken yükleniyor göstergesi görünür. İnternet yoksa ya da sunucu hata döndürürse "Kişiler yüklenemedi" mesajı ve isteği yeniden yapan "Tekrar dene" düğmesi çıkar.

## Kalıcı veri

Kaydedilen kişiler AsyncStorage'da `savedContacts` anahtarı altında JSON metni olarak saklanır. Kişinin tüm nesnesi saklandığı için Kaydedilenler ekranı ve oradan açılan Detay internet olmadan da çalışır. Liste `SavedContactsContext` ile Detay ve Kaydedilenler ekranları arasında paylaşılır; bir ekranda yapılan değişiklik diğerinde hemen görünür.

## Navigasyon

```
Native Stack (kök)
├── Tabs (Bottom Tab)
│   ├── Rehber
│   └── Kaydedilenler
└── Detay
```

Detay ekranı kökteki Stack'te olduğu için hem Rehber'den hem Kaydedilenler'den açılır.

## Teknolojiler

- Expo SDK 58 (React Native 0.88, React 19.3), JavaScript
- React Navigation 7 (Native Stack + Bottom Tabs)
- @react-native-async-storage/async-storage 2.2
- @expo/vector-icons (Ionicons)
- EAS Build (preview APK)

## Çalıştırma

```
npm install
npx expo start
```

Terminalde çıkan QR kod, telefondaki Expo Go uygulamasıyla açılır.

APK yeniden derlemek için:

```
npx eas-cli build --platform android --profile preview
```

## Klasör yapısı

```
App.js                     NavigationContainer ve SavedContactsProvider
src/
  api/contacts.js          API isteği
  hooks/useContacts.js     Kişileri çekme; yükleniyor, hata ve tekrar deneme durumu
  context/                 Kaydedilen kişiler Context'i
  storage/                 AsyncStorage okuma/yazma
  navigation/              RootNavigator (Stack), TabNavigator (sekmeler)
  screens/                 ListScreen, DetailScreen, SavedScreen
  components/              Liste satırı, arama kutusu, yaş süzgeci, durum ekranları, düğmeler
  utils/                   Arama/süzgeç, adres biçimi, tel:/mailto: adresleri
```
