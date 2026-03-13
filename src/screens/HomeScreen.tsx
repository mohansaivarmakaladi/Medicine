import React,{useState,useCallback} from 'react'
import {
View,
Text,
StyleSheet,
ScrollView,
Platform
} from 'react-native'

import { useFocusEffect } from '@react-navigation/native'
import AsyncStorage from '@react-native-async-storage/async-storage'

export default function HomeScreen(){

const [medCount,setMedCount] = useState(0)
const [notifCount,setNotifCount] = useState(0)
const [reportCount,setReportCount] = useState(0)
const [caretaker,setCaretaker] = useState('Not Set')
const [caretakerRelation,setCaretakerRelation] = useState('')
const [caretakerNumber,setCaretakerNumber] = useState('')
const [profilePercent,setProfilePercent] = useState(0)

useFocusEffect(
  useCallback(() => {
    loadDashboard()
  }, [])
)

async function loadDashboard(){

const meds = await AsyncStorage.getItem('medicines')
const notifs = await AsyncStorage.getItem('notifications')
const reports = await AsyncStorage.getItem('reports')
const profile = await AsyncStorage.getItem('profile')

if(meds){
setMedCount(JSON.parse(meds).length)
}

if(notifs){
const list = JSON.parse(notifs)
const unread = list.filter((n:any)=>!n.read)
setNotifCount(unread.length)
}

if(reports){
setReportCount(JSON.parse(reports).length)
}

if(profile){

const p = JSON.parse(profile)

setCaretaker(p.caretakerName || 'Not Set')
setCaretakerRelation(p.caretakerRelation || '')
setCaretakerNumber(p.caretakerNumber || '')

let filled = 0
Object.values(p).forEach(v=>{
if(v) filled++
})

setProfilePercent(Math.round((filled/8)*100))

}

}

return(

<ScrollView style={styles.container} showsVerticalScrollIndicator={false} contentContainerStyle={{paddingBottom:40}}>

  {/* Hero Header */}
  <View style={styles.hero}>
    <View>
      <Text style={styles.welcome}>Welcome back 👋</Text>
      <Text style={styles.appName}>AgeWell</Text>
      <Text style={styles.appTagline}>Your daily health companion</Text>
    </View>
    <View style={styles.heroBadge}>
      <Text style={styles.heroBadgeText}>🏥</Text>
    </View>
  </View>

  {/* Stats Grid */}
  <View style={styles.grid}>
    <StatCard title="Medicines" value={medCount} icon="💊" color="#6c7ef7" light="#eef2ff"/>
    <StatCard title="Unread Alerts" value={notifCount} icon="🔔" color="#e05c5c" light="#fff0f0"/>
    <StatCard title="Reports" value={reportCount} icon="📄" color="#10b981" light="#ecfdf5"/>
    <StatCard title="Profile" value={profilePercent+'%'} icon="👤" color="#f59e0b" light="#fffbeb"/>
  </View>

  {/* Profile Progress Bar */}
  <View style={styles.progressCard}>
    <View style={styles.progressHeader}>
      <Text style={styles.progressLabel}>Profile Completion</Text>
      <Text style={styles.progressValue}>{profilePercent}%</Text>
    </View>
    <View style={styles.progressTrack}>
      <View style={[styles.progressFill,{width:`${profilePercent}%`}]}/>
    </View>
    {profilePercent < 100 && (
      <Text style={styles.progressHint}>Complete your profile for better care 💙</Text>
    )}
  </View>

  {/* Caretaker Card */}
  <Text style={styles.sectionLabel}>Caretaker</Text>
  <View style={styles.caretakerCard}>
    <View style={styles.caretakerIcon}>
      <Text style={{fontSize:26}}>🧑‍⚕️</Text>
    </View>
    <View style={{flex:1}}>
      <Text style={styles.caretakerName}>{caretaker}</Text>
      {caretakerRelation ? (
        <Text style={styles.caretakerMeta}>{caretakerRelation}</Text>
      ) : null}
      {caretakerNumber ? (
        <View style={styles.phoneBadge}>
          <Text style={styles.phoneBadgeText}>📞 {caretakerNumber}</Text>
        </View>
      ) : (
        <Text style={styles.caretakerMeta}>No contact info set</Text>
      )}
    </View>
  </View>

  {/* About Section */}
  <Text style={styles.sectionLabel}>About AgeWell</Text>
  <View style={styles.aboutCard}>

    <Feature
      icon="💊"
      title="Medicine Reminders"
      desc="Get daily reminders for every medicine, morning to night."
    />
    <Feature
      icon="📄"
      title="Medical Reports"
      desc="Upload and access your health reports anytime, all in one place."
    />
    <Feature
      icon="🔔"
      title="Smart Notifications"
      desc="Stay on top of medication schedules with timely alerts."
    />
    <Feature
      icon="🆘"
      title="Emergency Contacts"
      desc="Quick access to caretakers and emergency numbers when needed."
    />
    <Feature
      icon="👤"
      title="Personal Profile"
      desc="Store health conditions, education, and caretaker details securely."
      last
    />

  </View>

</ScrollView>

)

}

function StatCard({title,value,icon,color,light}:any){
return(
  <View style={[styles.statCard,{backgroundColor:light}]}>
    <Text style={styles.statIcon}>{icon}</Text>
    <Text style={[styles.statValue,{color}]}>{value}</Text>
    <Text style={styles.statTitle}>{title}</Text>
  </View>
)
}

function Feature({icon,title,desc,last}:any){
return(
  <View style={[styles.feature, last && {borderBottomWidth:0, marginBottom:0}]}>
    <View style={styles.featureIcon}>
      <Text style={{fontSize:20}}>{icon}</Text>
    </View>
    <View style={{flex:1}}>
      <Text style={styles.featureTitle}>{title}</Text>
      <Text style={styles.featureDesc}>{desc}</Text>
    </View>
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

// Hero
hero:{
  flexDirection:'row',
  justifyContent:'space-between',
  alignItems:'center',
  marginBottom:24,
},

welcome:{
  fontSize:14,
  color:'#8a92a6',
  fontWeight:'500',
},

appName:{
  fontSize:32,
  fontWeight:'800',
  color:'#1a1f2e',
  letterSpacing:-1,
},

appTagline:{
  fontSize:13,
  color:'#8a92a6',
  marginTop:2,
  fontWeight:'500',
},

heroBadge:{
  width:56,
  height:56,
  borderRadius:16,
  backgroundColor:'#eef2ff',
  alignItems:'center',
  justifyContent:'center',
},

heroBadgeText:{
  fontSize:28,
},

// Stats
grid:{
  flexDirection:'row',
  flexWrap:'wrap',
  justifyContent:'space-between',
  marginBottom:16,
},

statCard:{
  width:'47%',
  padding:18,
  borderRadius:16,
  marginBottom:12,
},

statIcon:{
  fontSize:22,
  marginBottom:8,
},

statValue:{
  fontSize:28,
  fontWeight:'800',
  letterSpacing:-0.5,
},

statTitle:{
  fontSize:12,
  fontWeight:'600',
  color:'#6b7280',
  marginTop:3,
},

// Progress
progressCard:{
  backgroundColor:'#fff',
  borderRadius:16,
  padding:16,
  marginBottom:20,
  shadowColor:'#b0b8c9',
  shadowOffset:{width:0,height:2},
  shadowOpacity:0.12,
  shadowRadius:8,
  elevation:3,
},

progressHeader:{
  flexDirection:'row',
  justifyContent:'space-between',
  marginBottom:10,
},

progressLabel:{
  fontSize:14,
  fontWeight:'600',
  color:'#1a1f2e',
},

progressValue:{
  fontSize:14,
  fontWeight:'700',
  color:'#6c7ef7',
},

progressTrack:{
  height:8,
  backgroundColor:'#f0f3f8',
  borderRadius:99,
  overflow:'hidden',
},

progressFill:{
  height:8,
  backgroundColor:'#6c7ef7',
  borderRadius:99,
},

progressHint:{
  fontSize:12,
  color:'#8a92a6',
  marginTop:8,
  fontWeight:'500',
},

// Section label
sectionLabel:{
  fontSize:12,
  fontWeight:'700',
  color:'#8a92a6',
  letterSpacing:0.8,
  textTransform:'uppercase',
  marginBottom:8,
  marginLeft:2,
},

// Caretaker
caretakerCard:{
  backgroundColor:'#fff',
  borderRadius:16,
  padding:16,
  flexDirection:'row',
  alignItems:'center',
  gap:14,
  marginBottom:20,
  shadowColor:'#b0b8c9',
  shadowOffset:{width:0,height:2},
  shadowOpacity:0.12,
  shadowRadius:8,
  elevation:3,
},

caretakerIcon:{
  width:52,
  height:52,
  borderRadius:14,
  backgroundColor:'#eef2ff',
  alignItems:'center',
  justifyContent:'center',
},

caretakerName:{
  fontSize:16,
  fontWeight:'700',
  color:'#1a1f2e',
  marginBottom:3,
},

caretakerMeta:{
  fontSize:13,
  color:'#8a92a6',
  fontWeight:'500',
},

phoneBadge:{
  alignSelf:'flex-start',
  marginTop:5,
  backgroundColor:'#eef2ff',
  paddingHorizontal:10,
  paddingVertical:4,
  borderRadius:8,
},

phoneBadgeText:{
  fontSize:12,
  fontWeight:'600',
  color:'#6c7ef7',
},

// About
aboutCard:{
  backgroundColor:'#fff',
  borderRadius:16,
  paddingHorizontal:16,
  paddingVertical:8,
  marginBottom:20,
  shadowColor:'#b0b8c9',
  shadowOffset:{width:0,height:2},
  shadowOpacity:0.12,
  shadowRadius:8,
  elevation:3,
},

feature:{
  flexDirection:'row',
  alignItems:'flex-start',
  gap:14,
  paddingVertical:14,
  borderBottomWidth:1,
  borderBottomColor:'#f0f3f8',
},

featureIcon:{
  width:42,
  height:42,
  borderRadius:12,
  backgroundColor:'#f4f6fb',
  alignItems:'center',
  justifyContent:'center',
},

featureTitle:{
  fontSize:14,
  fontWeight:'700',
  color:'#1a1f2e',
  marginBottom:3,
},

featureDesc:{
  fontSize:13,
  color:'#8a92a6',
  lineHeight:18,
  fontWeight:'500',
},

})