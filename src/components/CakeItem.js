import { Image, ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'
import { height, width } from '../../assets/Dimensions'
import Screens from '../../routs/AllScreen'

const CakeItem = (props) => {
  const { img, name,price } = props.item
  const navigation = useNavigation()
  console.log(img); 

  return (
    <TouchableOpacity style={styles.cards} onPress={() => navigation.navigate('Screen3',{...props.item})}>
      <View style={styles.image}>
        <Image style={styles.img} source={img} />
      </View>
      <Text style={styles.Textname}>{name}</Text>
      {/* <Text style={styles.Textname}>{price}</Text> */}
     
    </TouchableOpacity>

  )
}

export default CakeItem

const styles = StyleSheet.create({
  img: {
     borderRadius: 15,
    height: '100%',
    width: '100%',
     borderWidth: 3 ,
     backgroundColor:"red",
     resizeMode:'contain',
  },
  cards: {
    justifyContent: 'space-around',
    borderRadius: 20,
    // height: height * 0.2,
    // width: width * 0.6,
    borderColor: 'black',
    // borderWidth: 5,
    fontSize: 3,
    // alignSelf: 'center',
    justifyContent: "center",
    marginHorizontal: 15,
    marginBottom: 20,

  },
  Textname: {
  fontSize:25,
  color:'black'
   
  },
  Textcontiner: {
    flex: 1,
    flexDirection: "column",
    alignItems: 'flex-end',
    justifyContent: "space-between",
    height: 100,
    width: 100,
  },
  image: {
    borderWidth: 3 , 
    borderRadius: 15 , 
    overflow:'hidden' ,
    height: height * 0.188,
    width: width * 0.4,
  },
})