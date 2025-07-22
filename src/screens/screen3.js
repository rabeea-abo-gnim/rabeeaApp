import React, { useContext, useState } from 'react';
import { height, width } from '../../assets/Dimensions';
import { View, Text, Image, StyleSheet, ImageBackground, TouchableOpacity, ScrollView } from 'react-native';
import Screens from '../../routs/AllScreen';
import { useNavigation } from '@react-navigation/native';
import MyContext from '../store/MyContext';

const Screen3 = (props) => {
  const { name, fozdok, serop, img, price, options } = props.route.params || {};
  const navigation = useNavigation();
  const [selectedOptions, setSelectedOptions] = useState({});
  const { cart, setCart } = useContext(MyContext);

  const handleOptionPress = (title, value) => {
    setSelectedOptions(prevState => ({
      ...prevState,
      [title]: value
    }));
  };

  const renderOptionsValues = (title, values) => {
    return values.map(v => (
      <TouchableOpacity style={styles.touchableOption} key={v} onPress={() => handleOptionPress(title, v)}>
        <Text style={[
          styles.optionValue,
          selectedOptions[title] === v && styles.optionValueSelected
        ]}>
          {v}
        </Text>
      </TouchableOpacity>
    ));
  };

  const renderOptions = () => {
    if (!options) {
      return null;
    }

    return Object.entries(options).map(([title, values]) => (
      <View style={styles.optionItem} key={title}>
        <Text style={styles.optionKey}>{title}</Text>
        {renderOptionsValues(title, values)}
      </View>
    ));
  };

  const increaseProductCounter = () => {
    console.log({ name, img, price, selectedOptions });
    setCart(prevCounter => [...prevCounter, { name, fozdok, serop, img, price, options:selectedOptions }]);
    navigation.navigate(Screens.Screen2);
  };

  return (
    <ImageBackground style={styles.bgImage}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.item}>{name}</Text>
        {renderOptions()}
        <Image style={styles.img} source={img} />
        <Text style={styles.price}>{price}</Text>
        <TouchableOpacity style={styles.button} onPress={increaseProductCounter}>
          <Text style={styles.buttonText}>Add Product</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() =>{ 
          increaseProductCounter();
          navigation.navigate(Screens.Screen4)
        }} >
          <Text style={styles.buttonText}>Finish the order</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate(Screens.Screen2)}>
          <Text style={styles.buttonText}>To Retreat</Text>
        </TouchableOpacity>
      </ScrollView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  bgImage: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: 'center',  
    justifyContent: 'center',  
  },
  container: {
    padding: 20, 
    alignItems: 'center',  
  },
  img: {
    height: 200,
    width: 200,
    marginVertical: 20,
  },
  item: {
    fontSize: 30,
    color: 'black',
    marginBottom: 20,  
  },
  price: {
    fontSize: 24,
    color: 'black',
    marginBottom: 20,
  },
  optionItem: {
    marginVertical: 10,
    width: '100%',  
    alignItems: 'flex-start',  
  },
  optionKey: {
    fontSize: 25,
    color: 'black',
    marginBottom: 5,  
  },
  optionValue: {
    fontSize: 20,
    color: 'black',
    borderWidth: 1,
    marginBottom: 10,
    marginHorizontal: 20,
    borderRadius: 20,
    width: '70%',
    textAlign: 'center',
    paddingVertical: 10,  
  },
  optionValueSelected: {
    backgroundColor: 'green',
    color: 'white',
  },
  touchableOption: {
    height: height * 0.09,
    width: width * 0.4,
    alignItems: 'center',  
  },
  buttonText: {
    fontSize: 20,
    textAlign: 'center',
    color: "black",
  },
  button: {
    borderRadius: 20,
    borderWidth: 3,
    height: height * 0.05,
    width: width * 0.4,
    marginVertical: 10,  
    justifyContent: 'center',  
    alignItems: 'center',  
  },
});

export default Screen3;
