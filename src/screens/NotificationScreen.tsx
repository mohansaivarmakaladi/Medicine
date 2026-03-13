import React, {useState} from 'react'
import {
View,
Text,
FlatList,
TouchableOpacity,
StyleSheet,
Platform
} from 'react-native'

import AsyncStorage from '@react-native-async-storage/async-storage'
import {useFocusEffect} from '@react-navigation/native'

export default function NotificationScreen(){

const [notifications,setNotifications] = useState<any[]>([])

useFocusEffect(
React.useCallback(() => {
loadNotifications()
}, [])
)

async function loadNotifications(){

const data = await AsyncStorage.getItem('notifications')

if(data){
setNotifications(JSON.parse(data))
}

}

async function clearAll(){
  setNotifications([])
  await AsyncStorage.removeItem('notifications')
}

async function markRead(id:string){

const updated = notifications.map(n =>
n.id === id ? {...n,read:true} : n
)

setNotifications(updated)

await AsyncStorage.setItem(
'notifications',
JSON.stringify(updated)
)

}

return(

<View style={styles.container}>

  <View style={styles.headerRow}>
    <View>
      <Text style={styles.header}>Notifications</Text>
      <Text style={styles.headerSub}>Your medicine reminders</Text>
    </View>
    {notifications.length > 0 && (
      <TouchableOpacity style={styles.clearBtn} onPress={clearAll}>
        <Text style={styles.clearBtnText}>Clear all</Text>
      </TouchableOpacity>
    )}
  </View>

  {notifications.length === 0 ? (

    <View style={styles.emptyBox}>
      <Text style={styles.emptyIcon}>🔔</Text>
      <Text style={styles.emptyTitle}>No notifications yet</Text>
      <Text style={styles.emptySubtitle}>Medicine reminders will appear here</Text>
    </View>

  ) : (

    <FlatList
      data={notifications}
      keyExtractor={item=>item.id}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{paddingBottom:24}}
      renderItem={({item})=>(

        <TouchableOpacity
          style={[styles.card, item.read && styles.read]}
          activeOpacity={0.75}
          onPress={()=>markRead(item.id)}
        >

          <View style={styles.cardTop}>
            <View style={styles.iconWrap}>
              <Text style={{fontSize:18}}>🔔</Text>
            </View>
            <View style={{flex:1}}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.body}>{item.body}</Text>
            </View>
          </View>

          <View style={styles.statusRow}>
            <View style={[styles.badge, item.read && styles.badgeRead]}>
              <Text style={[styles.badgeText, item.read && styles.badgeTextRead]}>
                {item.read ? '✓ Read' : '● Unread'}
              </Text>
            </View>
          </View>

        </TouchableOpacity>

      )}
    />

  )}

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

headerRow:{
  flexDirection:'row',
  justifyContent:'space-between',
  alignItems:'flex-end',
  marginBottom:24,
},

headerBlock:{
  flex:1,
},

header:{
  fontSize:30,
  fontWeight:'700',
  color:'#1a1f2e',
  letterSpacing:-0.5,
},

headerSub:{
  fontSize:13,
  color:'#8a92a6',
  marginTop:2,
  fontWeight:'500',
},

clearBtn:{
  backgroundColor:'#fff0f0',
  paddingHorizontal:14,
  paddingVertical:8,
  borderRadius:10,
  marginBottom:4,
},

clearBtnText:{
  fontSize:13,
  fontWeight:'600',
  color:'#e05c5c',
},

emptyBox:{
  flex:1,
  justifyContent:'center',
  alignItems:'center',
  gap:6,
},

emptyIcon:{
  fontSize:52,
  marginBottom:8,
},

emptyTitle:{
  fontSize:16,
  fontWeight:'600',
  color:'#4a5068',
},

emptySubtitle:{
  fontSize:13,
  color:'#8a92a6',
},

card:{
  backgroundColor:'#fff',
  padding:16,
  borderRadius:16,
  marginBottom:10,
  shadowColor:'#b0b8c9',
  shadowOffset:{width:0,height:2},
  shadowOpacity:0.12,
  shadowRadius:8,
  elevation:3,
},

read:{
  opacity:0.5,
},

cardTop:{
  flexDirection:'row',
  alignItems:'flex-start',
  gap:12,
  marginBottom:10,
},

iconWrap:{
  width:42,
  height:42,
  borderRadius:12,
  backgroundColor:'#f4f6fb',
  alignItems:'center',
  justifyContent:'center',
},

title:{
  fontWeight:'700',
  fontSize:14,
  color:'#1a1f2e',
  marginBottom:3,
},

body:{
  fontSize:13,
  color:'#6b7280',
  lineHeight:18,
},

statusRow:{
  flexDirection:'row',
  justifyContent:'flex-end',
},

badge:{
  paddingHorizontal:10,
  paddingVertical:4,
  borderRadius:20,
  backgroundColor:'#eef2ff',
},

badgeRead:{
  backgroundColor:'#f4f6fb',
},

badgeText:{
  fontSize:11,
  fontWeight:'600',
  color:'#6c7ef7',
},

badgeTextRead:{
  color:'#8a92a6',
},

})