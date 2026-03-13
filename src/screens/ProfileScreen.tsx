import React, {useState,useEffect} from 'react'
import {
View,
Text,
TextInput,
TouchableOpacity,
StyleSheet,
ScrollView,
Platform
} from 'react-native'

import AsyncStorage from '@react-native-async-storage/async-storage'

export default function ProfileScreen(){

const [edit,setEdit] = useState(false)

const [profile,setProfile] = useState({
  elderName:'',
  elderPhone:'',
  caretakerName:'',
  caretakerRelation:'',
  caretakerNumber:'',
  educated:'',
  emergency1:'',
  emergency2:'',
})

useEffect(()=>{
loadProfile()
},[])

async function loadProfile(){

const data = await AsyncStorage.getItem('profile')

if(data){
setProfile(JSON.parse(data))
}

}

async function saveProfile(){

await AsyncStorage.setItem(
'profile',
JSON.stringify(profile)
)

setEdit(false)

}

function updateField(key:string,value:string){

setProfile({
...profile,
[key]:value
})

}

return(

<ScrollView style={styles.container} showsVerticalScrollIndicator={false} contentContainerStyle={{paddingBottom:40}}>

  {/* Header */}
  <View style={styles.header}>
    <View>
      <Text style={styles.title}>Profile</Text>
      <Text style={styles.subtitle}>Personal & emergency info</Text>
    </View>
    <TouchableOpacity style={styles.editBtn} onPress={()=>setEdit(!edit)}>
      <Text style={styles.editBtnText}>{edit ? 'Cancel' : '✏️ Edit'}</Text>
    </TouchableOpacity>
  </View>

  {/* Elder Info */}
  <Text style={styles.sectionLabel}>Elder Information</Text>
  <View style={styles.card}>
    <Field
      label="Elder Name"
      placeholder="Full name"
      value={profile.elderName}
      editable={edit}
      onChange={(v:string)=>updateField('elderName',v)}
    />
    <Field
      label="Elder Phone Number"
      placeholder="Phone number"
      value={profile.elderPhone}
      editable={edit}
      keyboardType="phone-pad"
      onChange={(v:string)=>updateField('elderPhone',v)}
    />
    <Field
      label="Educated"
      placeholder="e.g. Graduate, High School, None"
      value={profile.educated}
      editable={edit}
      onChange={(v:string)=>updateField('educated',v)}
      last
    />
  </View>

  {/* Caretaker Info */}
  <Text style={styles.sectionLabel}>Caretaker Information</Text>
  <View style={styles.card}>
    <Field
      label="Caretaker Name"
      placeholder="Full name"
      value={profile.caretakerName}
      editable={edit}
      onChange={(v:string)=>updateField('caretakerName',v)}
    />
    <Field
      label="Relation with Patient"
      placeholder="e.g. Son, Daughter, Nurse"
      value={profile.caretakerRelation}
      editable={edit}
      onChange={(v:string)=>updateField('caretakerRelation',v)}
    />
    <Field
      label="Caretaker Number"
      placeholder="Phone number"
      value={profile.caretakerNumber}
      editable={edit}
      keyboardType="phone-pad"
      onChange={(v:string)=>updateField('caretakerNumber',v)}
      last
    />
  </View>

  {/* Emergency Contacts */}
  <Text style={styles.sectionLabel}>Emergency Contacts</Text>
  <View style={styles.card}>
    <Field
      label="Emergency Number 1"
      placeholder="Phone number"
      value={profile.emergency1}
      editable={edit}
      keyboardType="phone-pad"
      onChange={(v:string)=>updateField('emergency1',v)}
    />
    <Field
      label="Emergency Number 2"
      placeholder="Phone number"
      value={profile.emergency2}
      editable={edit}
      keyboardType="phone-pad"
      onChange={(v:string)=>updateField('emergency2',v)}
      last
    />
  </View>

  {edit && (
    <TouchableOpacity style={styles.saveBtn} onPress={saveProfile}>
      <Text style={styles.saveBtnText}>Save Profile</Text>
    </TouchableOpacity>
  )}

</ScrollView>

)

}

function Field({label,placeholder,value,editable,onChange,keyboardType,last}:any){

return(

<View style={[styles.field, last && {marginBottom:0, borderBottomWidth:0}]}>
  <Text style={styles.label}>{label}</Text>
  <TextInput
    style={[styles.input, editable && styles.inputActive]}
    value={value}
    editable={editable}
    onChangeText={onChange}
    placeholder={editable ? placeholder : '—'}
    placeholderTextColor="#b0b8c9"
    keyboardType={keyboardType || 'default'}
  />
</View>

)

}

const styles = StyleSheet.create({

container:{
  flex:1,
  backgroundColor:'#f0f3f8',
  paddingHorizontal:20,
  paddingTop: Platform.OS === 'ios' ? 56 : 32,
},

header:{
  flexDirection:'row',
  justifyContent:'space-between',
  alignItems:'flex-start',
  marginBottom:24,
},

title:{
  fontSize:30,
  fontWeight:'700',
  color:'#1a1f2e',
  letterSpacing:-0.5,
},

subtitle:{
  fontSize:13,
  color:'#8a92a6',
  marginTop:2,
  fontWeight:'500',
},

editBtn:{
  backgroundColor:'#eef2ff',
  paddingHorizontal:14,
  paddingVertical:9,
  borderRadius:10,
  marginTop:4,
},

editBtnText:{
  fontSize:13,
  fontWeight:'600',
  color:'#6c7ef7',
},

sectionLabel:{
  fontSize:12,
  fontWeight:'700',
  color:'#8a92a6',
  letterSpacing:0.8,
  textTransform:'uppercase',
  marginBottom:8,
  marginLeft:2,
},

card:{
  backgroundColor:'#fff',
  borderRadius:16,
  paddingHorizontal:16,
  paddingTop:4,
  paddingBottom:4,
  marginBottom:20,
  shadowColor:'#b0b8c9',
  shadowOffset:{width:0,height:2},
  shadowOpacity:0.12,
  shadowRadius:8,
  elevation:3,
},

field:{
  paddingVertical:14,
  borderBottomWidth:1,
  borderBottomColor:'#f0f3f8',
},

label:{
  fontSize:11,
  fontWeight:'700',
  color:'#8a92a6',
  letterSpacing:0.5,
  textTransform:'uppercase',
  marginBottom:6,
},

input:{
  fontSize:15,
  color:'#1a1f2e',
  fontWeight:'500',
  paddingVertical:0,
},

inputActive:{
  borderWidth:1.5,
  borderColor:'#6c7ef7',
  borderRadius:10,
  paddingHorizontal:12,
  paddingVertical:9,
  backgroundColor:'#f8f9fc',
  marginTop:2,
},

saveBtn:{
  backgroundColor:'#6c7ef7',
  paddingVertical:14,
  borderRadius:14,
  alignItems:'center',
  marginTop:4,
},

saveBtnText:{
  color:'#fff',
  fontWeight:'700',
  fontSize:15,
  letterSpacing:0.2,
},

})