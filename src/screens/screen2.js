import React, { useContext, useEffect, useState } from 'react';
import { FlatList, ImageBackground, TextInput, View, StyleSheet, Button, Text, TouchableOpacity, Image } from 'react-native';
import { height, width } from '../../assets/Dimensions';
import CakeItem from '../components/CakeItem';
import { cakeData } from '../res/data';
import { useNavigation } from '@react-navigation/native';
import MyContext from '../store/MyContext';
import Images from '../photos/images';
import Screens from '../../routs/AllScreen';
import { findProduct } from '../api';

const Screen2 = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredData, setFilteredData] = useState(cakeData);
  const [cart, setCart] = useState([]);

  const navigation = useNavigation();

  const handleSearch = (text) => {
    setSearchQuery(text);
    if (text) {
      const newData = cakeData.filter(item => {
        const itemData = item.name ? item.name.toUpperCase() : ''.toUpperCase();
        const textData = text.toUpperCase();
        return itemData.indexOf(textData) > -1;
      });
      setFilteredData(newData);
    } else {
      setFilteredData(cakeData);
    }
  };

  const addToCart = (item) => {
    setCart([...cart, item]);
  };
  
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const result = await findProduct();
        console.log(result);
      } catch (error) {
        console.error("Error fetching product:", error);
      }
    };
  
    fetchProduct();
  }, []);
  

  return (
    <ImageBackground
      source={require('../photos/Background.png')}
      style={styles.bgImage}>
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search..."
          value={searchQuery}
          onChangeText={(text) => handleSearch(text)}
        />
        <TouchableOpacity onPress={() => navigation.navigate(Screens.Cart)}>
          <Image style={styles.cart} source={Images.Cart()} />
        </TouchableOpacity>
      </View>
      <FlatList
        data={filteredData}
        renderItem={({ item }) => (
          <CakeItem item={item} addToCart={() => addToCart(item)} />
        )}
        numColumns={2}
        contentContainerStyle={styles.listContainer}
      />
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  bgImage: {
    flex: 1,
  },
  cart: {
    height: height * 0.1,
    width: width * 0.2,
  },
  searchContainer: {
    padding: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 10,
    margin: 10,
  },
  searchInput: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 5,
    paddingLeft: 10,
    flex: 1,
    marginRight: 10,
  },
  listContainer: {
    alignItems: 'center',
    paddingBottom: 20,
  },
  ccs: {
    alignItems: 'center',
  },
  scroll: {
    height: height * 0.2,
  },
  Textcontiner: {
    flex: 1,
    flexDirection: "column",
    alignItems: 'flex-end',
    justifyContent: "space-between",
    height: 100,
    width: 100,
  },
  button: {
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'lightblue',
    borderRadius: 10,
  },
  Textname: {
    borderRadius: 20,
    margin: 20,
  },
  cards: {
    justifyContent: 'space-around',
    borderRadius: 20,
    height: height * 0.2,
    width: width * 0.4,
    borderColor: 'black',
    borderWidth: 1,
    flexDirection: 'column',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    margin: 5,
    padding: 10,
  },
  img: {
    borderRadius: 20,
    height: height * 0.188,
    width: width * 0.375,
  },
  container: {
    height: 200,
    backgroundColor: 'red',
  },
  buttonText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'black',
  },
  Text: {
    fontSize: 20,
    textAlign: 'center',
    borderWidth: 1,
    margin: 20,
    color: 'black',
    borderRadius: 20,
    padding: 10,
    backgroundColor: '#e3e3e3',
  },
});

export default Screen2;
