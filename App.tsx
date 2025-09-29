import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'react-native';
import CampusMapScreen from './src/screens/CampusMapScreen';

const Stack = createStackNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      <Stack.Navigator
        initialRouteName="CampusMap"
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="CampusMap" component={CampusMapScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;