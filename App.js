import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import LoginScreen from './src/screens/LoginScreen';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View } from 'react-native';
import MainNavigator from './routs/nav';
import MyProvider from './src/store/MyProvider';

const Stack = createNativeStackNavigator();

const App = () => {
  return (
    <MyProvider>
      <View style={{ flex: 1 }}>
        <MainNavigator />
      </View>
    </MyProvider>

  );
};


export default App;



