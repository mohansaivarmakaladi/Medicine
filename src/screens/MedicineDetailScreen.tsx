import React from 'react'
import {View,Text,Image,StyleSheet} from 'react-native'

export default function MedicineDetailScreen({route}:any){

const {medicine} = route.params

return(

<View style={styles.container}>

<Image source={{uri:medicine.image}} style={styles.image}/>

<Text style={styles.name}>{medicine.name}</Text>

<Text style={styles.time}>Reminder: {medicine.time}</Text>

</View>

)

}

const styles = StyleSheet.create({

container:{
flex:1,
alignItems:'center',
justifyContent:'center',
backgroundColor:'#fff'
},

image:{
width:250,
height:250,
borderRadius:15
},

name:{
fontSize:24,
fontWeight:'bold',
marginTop:20
},

time:{
fontSize:18,
color:'#666'
}

})

