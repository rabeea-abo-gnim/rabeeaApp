import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import Screen2 from '../src/screens/screen2';
import { View, Button } from 'react-native';
import Screens from './AllScreen';
import LoginScreen from '../src/screens/LoginScreen';
import Screen3 from '../src/screens/screen3';
import Screen4 from '../src/screens/screen4';
import Cart from '../src/screens/Cart';



const MainNavigator = () => {

    const Stack = createNativeStackNavigator()

    return (
        <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name={Screens.LoginScreen} component={LoginScreen} />
          <Stack.Screen name={Screens.Screen2} component={Screen2} options={{ title: 'Overview' }} />
          <Stack.Screen name={Screens.Screen3} component={Screen3} options={{ title: 'Overview' }} />
          <Stack.Screen name={Screens.Screen4} component={Screen4} options={{ title: 'Overview' }} />
          <Stack.Screen name={Screens.Cart} component={Cart} options={{ title: 'Overview' }} />
        </Stack.Navigator>
      </NavigationContainer>
    )
}
const FirstPage = ({ navigation }) => {
    const goToSecondPage = () => {
      navigation.navigate('SecondPage');
    };
  
    return (
      <View>
        {/* زر أو عنصر للانتقال إلى الصفحة الثانية */}
        <Button title="الصفحة الثانية" onPress={goToSecondPage} />
      </View>
    );
  };
  
  
  // SecondPage.js
  
  
  const SecondPage = () => {
    return (
      <View>
        {/* محتوى الصفحة الثانية */}
        <Text>أنت الآن في الصفحة الثانية</Text>
      </View>
    );
  };

export default MainNavigator; 