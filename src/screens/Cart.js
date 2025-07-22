import React, { useContext } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, Button } from 'react-native';
import MyContext from '../store/MyContext';
import { CartContext } from './CartContext';
import { height, width } from '../../assets/Dimensions';
import { useNavigation } from '@react-navigation/native';

const CartScreen = () => {
    const { cart, setCart } = useContext(MyContext);
    const navigation = useNavigation();

    const handleRemoveItem = (index) => {
        const updatedCart = [...cart];
        updatedCart.splice(index, 1);
        setCart(updatedCart);
    };

    const getTotal = () => {
        let total = 0;
        cart.forEach(({ price }) => {
            total += +price; // Cast price to a number
        });
        return total;
    };
    
    return (
        <View style={styles.container}>
            <Text style={styles.cartTitle}>Your Shopping Cart</Text>
            <ScrollView contentContainerStyle={styles.scrollContainer}>
            {cart.map((item, index) => (
                <View key={index} style={styles.item}>
                    <Image style={styles.img} source={item.img} />
                    <View style={styles.itemDetails}>
                        <Text style={styles.name}>{item.name}</Text>
                        {item.options&&Object.entries(item.options).map(([key,value])=>
                            <Text>{key} : {value}</Text>
                        )}
                        <Text style={styles.price}>{item.price}₪</Text>
                    </View>
                    <TouchableOpacity 
                        style={styles.removeButton} 
                        onPress={() => handleRemoveItem(index)}
                    >
                        <Text style={styles.removeButtonText}>Remove</Text>
                    </TouchableOpacity>
                </View>
            ))}
            </ScrollView>
            <View style={styles.footer}>
                <Text style={styles.total}>Total: {getTotal()}₪</Text>
                <Button title='Finish' onPress={() => navigation.navigate('Screen4')} color="#ff6666" />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f8f8',
        paddingVertical: 20,
        alignItems: 'center',
    },
    cartTitle: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 30,
        textAlign: 'center',
    },
    scrollContainer: {
        paddingBottom: 20,
        width: '100%', 
        alignItems: 'center', 
    },
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 5,
        elevation: 5,
        marginVertical: 10,
        padding: 15,
        width: width * 0.9,
        borderWidth: 1, 
        borderColor: '#ddd', 
    },
    img: {
        height: 80,
        width: 80,
        borderRadius: 10,
        marginRight: 20,
    },
    itemDetails: {
        flex: 1,
    },
    name: {
        color: '#333',
        fontSize: 20,
        fontWeight: '600',
        marginBottom: 5,
    },
    options: {
        color: '#666', 
        fontSize: 16,
        marginBottom: 5,
    },
    price: {
        color: '#888',
        fontSize: 18,
        fontWeight: 'bold', 
    },
    removeButton: {
        backgroundColor: '#ff6666',
        paddingVertical: 5,
        paddingHorizontal: 10,
        borderRadius: 5,
        alignSelf: 'flex-start', 
    },
    removeButtonText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: 'bold',
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        width: '100%',
        marginTop: 20,
        paddingBottom: 20,
    },
    total: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
    },
});

export default CartScreen;
