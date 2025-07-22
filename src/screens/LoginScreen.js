

import React, { useState } from 'react';
import { View, Text, TextInput, Button, Image, StyleSheet, ImageBackground, TouchableOpacity, Linking, Alert } from 'react-native';
import { height, width } from '../../assets/Dimensions';
import { Colors } from 'react-native/Libraries/NewAppScreen';
import Screens from '../../routs/AllScreen';

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const openDialer = () => {
    const phoneNumber = '1234567890';
    const url = `tel:${phoneNumber}`;
    Linking.canOpenURL(url)
      .then((supported) => {
        if (supported) {
          Linking.openURL(url);
        } else {
          Alert.alert('Error', 'Your device does not support this feature.');
        }
      })
      .catch((err) => console.error('An error occurred', err));
  };

  return (
    <ImageBackground
      source={require('../photos/Background.png')}
      style={styles.image}
    >
      <View style={styles.mainContainer}>

        <Text style={styles.titleText}>CAKE HOUSE</Text>

        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.orderButton} onPress={() => navigation.navigate(Screens.Screen2)}>
            <Text style={styles.buttonText}>اطلب الان+</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.navigationButtons}>
          <TouchableOpacity onPress={() => navigation.navigate(Screens.LoginScreen)}>
            <Text style={styles.navText}>الرئيسية</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={openDialer}>
            <Text style={styles.navText}>اتصل بنا</Text>
          </TouchableOpacity>
        </View>

      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // add a semi-transparent background overlay
  },
  titleText: {
    fontSize: 40,
    color: 'white',
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
    backgroundColor: 'rgba(255, 105, 180, 0.7)', // transparent pink background
    padding: 10,
    borderRadius: 10,
  },
  image: {
    flex: 1,
    resizeMode: 'cover',
  },
  buttonContainer: {
    marginVertical: 20,
    width: '80%',
  },
  orderButton: {
    backgroundColor: 'pink',
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 2, height: 2 },
    shadowRadius: 5,
    elevation: 5,
  },
  buttonText: {
    fontSize: 20,
    color: 'white',
    fontWeight: 'bold',
  },
  navigationButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '80%',
    marginTop: 20,
  },
  navText: {
    fontSize: 20,
    color: 'white',
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: 'rgba(255, 105, 180, 0.7)',
    borderRadius: 10,
    textAlign: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 1, height: 1 },
    shadowRadius: 5,
    elevation: 3,
  },
});

export default LoginScreen;
