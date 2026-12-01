import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { ListScreen } from '../screens/ListScreen';
import { SavedScreen } from '../screens/SavedScreen';

const Tab = createBottomTabNavigator();

const tabIcons = {
  List: 'people',
  Saved: 'bookmark',
};

export const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarActiveTintColor: '#2563eb',
        tabBarInactiveTintColor: '#6b7280',
        tabBarIcon: ({ color, size }) => (
          <Ionicons name={tabIcons[route.name]} color={color} size={size} />
        ),
      })}
    >
      <Tab.Screen name="List" component={ListScreen} options={{ title: 'Rehber' }} />
      <Tab.Screen name="Saved" component={SavedScreen} options={{ title: 'Kaydedilenler' }} />
    </Tab.Navigator>
  );
};
