import { ImageBackground, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import React, { useContext, useState } from 'react';
import { height, width } from '../../assets/Dimensions';
import MyContext from '../store/MyContext';

const Screen4 = () => {
    const { cart } = useContext(MyContext);
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [address, setAddress] = useState('');
    const [deliveryDate, setDeliveryDate] = useState('');
    const [deliveryTime, setDeliveryTime] = useState('');

    const getTotal = () => {
        let total = 0;
        cart.forEach(({ price }) => {
            total += +price; // Cast price to a number
        });
        return total;
    };

    return (
        <ImageBackground
            source={require('../photos/Background.png')}
            style={styles.image}
        >

            <Text style={styles.price}>{getTotal()}₪</Text>
            <ScrollView contentContainerStyle={styles.scrollContainer}>

                <View style={styles.container}>
                    <View style={styles.inputContainer}>
                        <Text style={styles.label}>Name:</Text>
                        <TextInput
                            style={styles.textInput}
                            placeholder="Enter your name"
                            placeholderTextColor="#888"
                            value={name}
                            onChangeText={setName}
                        />
                    </View>
                    <View style={styles.inputContainer}>
                        <Text style={styles.label}>Phone:</Text>
                        <TextInput
                            style={styles.textInput}
                            placeholder="Enter your phone number"
                            placeholderTextColor="#888"
                            keyboardType="phone-pad"
                            value={phone}
                            onChangeText={setPhone}
                        />
                    </View>
                    <View style={styles.inputContainer}>
                        <Text style={styles.label}>Home Address:</Text>
                        <TextInput
                            style={styles.textInput}
                            placeholder="Enter your Home Address"
                            placeholderTextColor="#888"
                            value={address}
                            onChangeText={setAddress}
                        />
                    </View>
                    <View style={styles.inputContainer}>
                        <Text style={styles.label}>Delivery Date:</Text>
                        <TextInput
                            style={styles.textInput}
                            placeholder="YYYY-MM-DD"
                            placeholderTextColor="#888"
                            value={deliveryDate}
                            onChangeText={setDeliveryDate}
                        />
                    </View>
                    <View style={styles.inputContainer}>
                        <Text style={styles.label}>Delivery Time:</Text>
                        <TextInput
                            style={styles.textInput}
                            placeholder="HH:MM"
                            placeholderTextColor="#888"
                            value={deliveryTime}
                            onChangeText={setDeliveryTime}
                        />
                    </View>
                    <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('NextScreen')}>
                        <Text style={styles.buttonText}>Finish the order</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>

        </ImageBackground>
    );
}

export default Screen4;

const styles = StyleSheet.create({
    image: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    container: {
        width: '90%',
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        padding: 30,
        borderRadius: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.4,
        shadowRadius: 6,
        elevation: 6,
        alignItems: 'center',
    },
    inputContainer: {
        marginBottom: 20,
        width: '100%',
    },
    label: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 5,
    },
    textInput: {
        height: 50,
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 10,
        backgroundColor: '#fff',
        fontSize: 16,
    },
    button: {
        backgroundColor: '#007BFF',
        borderRadius: 20,
        height: height * 0.06,
        width: width * 0.6,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 20,
    },
    buttonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    price: {
        width: '80%',
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        padding: 15,
        borderRadius: 10,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.5,
        shadowRadius: 5,
        elevation: 5,
        textAlign: 'center',
        color: 'black',
        fontSize: 24,
        marginBottom: 20,
    },
    scrollContainer: {
        paddingBottom: 20,
    },
});
