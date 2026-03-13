import React, {useState,useEffect} from 'react'
import {
View,
Text,
FlatList,
TouchableOpacity,
StyleSheet,
Platform,
PermissionsAndroid,
Alert
} from 'react-native'

import { pick } from '@react-native-documents/picker'
import FileViewer from 'react-native-file-viewer'
import AsyncStorage from '@react-native-async-storage/async-storage'
import RNFS from 'react-native-fs'

export default function ReportsScreen(){

const [reports,setReports] = useState<any[]>([])

useEffect(()=>{
loadReports()
},[])

async function loadReports(){

const data = await AsyncStorage.getItem('reports')

if(data){
setReports(JSON.parse(data))
}

}

// Request storage permissions for Android
async function requestStoragePermission() {
  if (Platform.OS !== 'android') return true;
  
  try {
    // For Android 13+ (API 33+)
    if (Platform.Version >= 33) {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES,
        {
          title: 'Storage Permission',
          message: 'This app needs access to your files to upload medical reports.',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        }
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    } 
    // For Android 12 and below
    else {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
        {
          title: 'Storage Permission',
          message: 'This app needs access to your files to upload medical reports.',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        }
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    }
  } catch (err) {
    console.warn(err);
    return false;
  }
}

async function pickPDF(){

try{

// Request permission first
const hasPermission = await requestStoragePermission();
if (!hasPermission) {
  Alert.alert('Permission Denied', 'Storage permission is required to upload files.');
  return;
}

const res = await pick({
type: ['application/pdf'],
mode: 'open',
})

if (res && res.length > 0) {
  const selectedFile = res[0];
  
  // Copy file to app's cache directory for persistent access
  const cacheDir = Platform.OS === 'android' 
    ? RNFS.CachesDirectoryPath 
    : RNFS.DocumentDirectoryPath;
    
  const fileName = `report_${Date.now()}_${selectedFile.name || 'document.pdf'}`;
  const destPath = `${cacheDir}/${fileName}`;
  
  // Copy the file to cache
  await RNFS.copyFile(selectedFile.uri, destPath);

  const file = {
    id: Date.now().toString(),
    name: selectedFile.name,
    uri: `file://${destPath}`
  }

  const updated = [...reports, file]

  setReports(updated)

  await AsyncStorage.setItem(
    'reports',
    JSON.stringify(updated)
  )
}

}catch(err){
console.log('Error picking file:', err)
Alert.alert('Error', 'Failed to pick file. Please try again.')
}

}

function openPDF(uri: string){

// Handle both file:// and content:// URIs
const fileUri = uri.startsWith('file://') ? uri : `file://${uri}`;
FileViewer.open(fileUri, { showOpenWithDialog: true })
.catch(err => {
  console.log('Error opening file:', err);
  Alert.alert('Error', 'Failed to open file. The file may have been moved or deleted.');
})

}

async function deleteReport(id: string) {
  const updated = reports.filter(r => r.id !== id)
  setReports(updated)
  await AsyncStorage.setItem('reports', JSON.stringify(updated))
}

return(

<View style={styles.container}>

  <View style={styles.header}>
    <Text style={styles.title}>Medical Reports</Text>
    <Text style={styles.subtitle}>Your uploaded documents</Text>
    <TouchableOpacity style={styles.uploadBtn} onPress={pickPDF}>
      <Text style={styles.uploadBtnText}>+ Upload PDF</Text>
    </TouchableOpacity>
  </View>

  <FlatList
    data={reports}
    keyExtractor={item=>item.id}
    showsVerticalScrollIndicator={false}
    contentContainerStyle={{paddingBottom: 24}}
    renderItem={({item})=>(

      <TouchableOpacity
        style={styles.card}
        activeOpacity={0.75}
        onPress={()=>openPDF(item.uri)}
      >

        <View style={styles.iconWrap}>
          <Text style={styles.icon}>📄</Text>
        </View>

        <View style={{flex:1}}>
          <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
          <Text style={styles.sub}>Tap to view report</Text>
        </View>

        <TouchableOpacity
          style={styles.deleteBtn}
          onPress={() => deleteReport(item.id)}
          hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}
        >
          <Text style={styles.deleteIcon}>✕</Text>
        </TouchableOpacity>

      </TouchableOpacity>

    )}
    ListEmptyComponent={
      <View style={styles.empty}>
        <Text style={styles.emptyIcon}>📂</Text>
        <Text style={styles.emptyText}>No reports uploaded yet</Text>
        <Text style={styles.emptySubText}>Tap Upload PDF to get started</Text>
      </View>
    }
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
  flexDirection:'column',
  alignItems:'flex-start',
  marginBottom:24,
  gap:4,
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
  fontWeight:'500',
  marginBottom:14,
},

uploadBtn:{
  backgroundColor:'#6c7ef7',
  paddingHorizontal:18,
  paddingVertical:11,
  borderRadius:12,
  alignSelf:'flex-start',
  justifyContent:'center',
  alignItems:'center',
},

uploadBtnText:{
  color:'#fff',
  fontWeight:'600',
  fontSize:13,
  letterSpacing:0.2,
},

card:{
  flexDirection:'row',
  alignItems:'center',
  backgroundColor:'#fff',
  padding:14,
  borderRadius:16,
  marginBottom:10,
  shadowColor:'#b0b8c9',
  shadowOffset:{width:0,height:2},
  shadowOpacity:0.12,
  shadowRadius:8,
  elevation:3,
},

iconWrap:{
  width:46,
  height:46,
  borderRadius:12,
  backgroundColor:'#f4f6fb',
  alignItems:'center',
  justifyContent:'center',
  marginRight:14,
},

icon:{
  fontSize:22,
},

name:{
  fontWeight:'600',
  fontSize:14,
  color:'#1a1f2e',
  marginBottom:3,
},

sub:{
  color:'#8a92a6',
  fontSize:12,
  fontWeight:'500',
},

deleteBtn:{
  width:30,
  height:30,
  borderRadius:8,
  backgroundColor:'#fff0f0',
  alignItems:'center',
  justifyContent:'center',
  marginLeft:8,
},

deleteIcon:{
  fontSize:11,
  color:'#e05c5c',
  fontWeight:'700',
},

empty:{
  alignItems:'center',
  marginTop:100,
  gap:6,
},

emptyIcon:{
  fontSize:52,
  marginBottom:8,
},

emptyText:{
  fontSize:16,
  fontWeight:'600',
  color:'#4a5068',
},

emptySubText:{
  fontSize:13,
  color:'#8a92a6',
},

})