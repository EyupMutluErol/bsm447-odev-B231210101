import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { DetailScreen } from '../screens/DetailScreen';
import { TabNavigator } from './TabNavigator';

const Stack = createNativeStackNavigator();

const getDetailOptions = ({ route }) => ({
  title: `${route.params.contact.name.first} ${route.params.contact.name.last}`,
  headerBackTitle: 'Geri',
});

export const RootNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Tabs" component={TabNavigator} options={{ headerShown: false }} />
      <Stack.Screen name="Detail" component={DetailScreen} options={getDetailOptions} />
    </Stack.Navigator>
  );
};
