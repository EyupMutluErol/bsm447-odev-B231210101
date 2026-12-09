import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { SavedContactsProvider } from './src/context/SavedContactsContext';
import { RootNavigator } from './src/navigation/RootNavigator';

export default function App() {
  return (
    <SavedContactsProvider>
      <NavigationContainer>
        <RootNavigator />
        <StatusBar style="dark" />
      </NavigationContainer>
    </SavedContactsProvider>
  );
}
