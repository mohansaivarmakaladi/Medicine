import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  TextInput,
  Image,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';
import notifee, {RepeatFrequency, TriggerType} from '@notifee/react-native';
import {launchImageLibrary} from 'react-native-image-picker';
import {useNavigation} from '@react-navigation/native';

export default function MedicineScreen() {
  const navigation = useNavigation<any>();

  const [name, setName] = useState('');
  const [time, setTime] = useState('Morning');
  const [image, setImage] = useState<any>(null);
  const [list, setList] = useState<any[]>([]);

  useEffect(() => {
    loadMedicines();
  }, []);

  async function loadMedicines() {
    const data = await AsyncStorage.getItem('medicines');
    if (data) {
      setList(JSON.parse(data));
    }
  }

  async function pickImage() {
    launchImageLibrary({mediaType: 'photo'}, res => {
      if (res.assets) {
        setImage(res.assets[0].uri);
      }
    });
  }

  async function scheduleMedicine(medicineName: string, selectedTime: string) {
    await notifee.requestPermission();

    const channelId = await notifee.createChannel({
      id: 'medicine',
      name: 'Medicine Reminder',
    });

    let hour = 8;
    let minutes = 0;
    if (selectedTime === 'Morning') {
      hour = 8;
      minutes = 30; // 12:30 AM
    }
    if (selectedTime === 'Afternoon') hour = 13; // 1:00 PM
    if (selectedTime === 'Evening') hour = 17; // 5:00 PM
    if (selectedTime === 'Night') hour = 21; // 9:00 PM

    const triggerDate = new Date();
    triggerDate.setHours(hour);
    triggerDate.setMinutes(minutes);
    triggerDate.setSeconds(0);

    if (triggerDate.getTime() <= Date.now()) {
      triggerDate.setDate(triggerDate.getDate() + 1);
    }

    await notifee.createTriggerNotification(
      {
        title: 'Medicine Reminder',
        body: `Take ${medicineName}`,
        android: {channelId},
      },
      {
        type: TriggerType.TIMESTAMP,
        timestamp: triggerDate.getTime(),
        repeatFrequency: RepeatFrequency.DAILY,
      },
    );
  }

  async function addMedicine() {
    if (!name) return;

    const item = {
      id: Date.now().toString(),
      name,
      time,
      image,
    };

    const updated = [...list, item];
    setList(updated);

    await AsyncStorage.setItem('medicines', JSON.stringify(updated));
    scheduleMedicine(name, time);

    setName('');
    setImage(null);
  }

  async function deleteMedicine(id: string) {
    const updated = list.filter(i => i.id !== id);
    setList(updated);
    await AsyncStorage.setItem('medicines', JSON.stringify(updated));
  }

  const TIME_SLOTS = [
    {label: 'Morning', icon: '🌅'},
    {label: 'Afternoon', icon: '☀️'},
    {label: 'Evening', icon: '🌇'},
    {label: 'Night', icon: '🌙'},
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Medications</Text>
        <Text style={styles.subtitle}>Set your Daily reminders</Text>
      </View>

      {/* Input Card */}
      <View style={styles.card}>
        <TextInput
          placeholder="Medicine name"
          placeholderTextColor="#b0b8c9"
          value={name}
          onChangeText={setName}
          style={styles.input}
        />

        {/* Time Selector */}
        <View style={styles.timeRow}>
          {TIME_SLOTS.map(slot => (
            <TouchableOpacity
              key={slot.label}
              style={[
                styles.timeChip,
                time === slot.label && styles.timeChipActive,
              ]}
              onPress={() => setTime(slot.label)}>
              <Text style={styles.timeIcon}>{slot.icon}</Text>
              <Text
                style={[
                  styles.timeLabel,
                  time === slot.label && styles.timeLabelActive,
                ]}>
                {slot.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Image Upload */}
        <TouchableOpacity style={styles.imageBtn} onPress={pickImage}>
          {image ? (
            <Image source={{uri: image}} style={styles.previewImage} />
          ) : (
            <View style={styles.imagePlaceholder}>
              <Text style={styles.imagePlaceholderIcon}>📷</Text>
              <Text style={styles.imagePlaceholderText}>Upload photo</Text>
            </View>
          )}
        </TouchableOpacity>

        {/* Add Button */}
        <TouchableOpacity style={styles.addBtn} onPress={addMedicine}>
          <Text style={styles.addBtnText}>Add Medicine</Text>
        </TouchableOpacity>
      </View>

      {/* List Header */}
      {list.length > 0 && (
        <Text style={styles.listHeader}>Your Medicines</Text>
      )}

      {/* Medicine List */}
      <FlatList
        data={list}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: 24}}
        renderItem={({item}) => (
          <TouchableOpacity
            style={styles.medicineCard}
            activeOpacity={0.75}
            onPress={() =>
              navigation.navigate('MedicineDetail', {medicine: item})
            }>
            {item.image ? (
              <Image source={{uri: item.image}} style={styles.medicineImage} />
            ) : (
              <View style={styles.medicineImageFallback}>
                <Text style={{fontSize: 22}}>💊</Text>
              </View>
            )}

            <View style={styles.medicineInfo}>
              <Text style={styles.medicineName}>{item.name}</Text>
              <View style={styles.timeBadge}>
                <Text style={styles.timeBadgeText}>
                  {TIME_SLOTS.find(s => s.label === item.time)?.icon}{' '}
                  {item.time}
                </Text>
              </View>
            </View>

            <TouchableOpacity
              style={styles.deleteBtn}
              onPress={() => deleteMedicine(item.id)}
              hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}>
              <Text style={styles.deleteIcon}>✕</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f3f8',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'ios' ? 56 : 32,
  },

  header: {
    marginBottom: 20,
  },

  title: {
    fontSize: 30,
    fontWeight: '700',
    color: '#1a1f2e',
    letterSpacing: -0.5,
  },

  subtitle: {
    fontSize: 13,
    color: '#8a92a6',
    marginTop: 2,
    fontWeight: '500',
  },

  // Input card
  card: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 18,
    marginBottom: 22,
    shadowColor: '#b0b8c9',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.18,
    shadowRadius: 12,
    elevation: 4,
  },

  input: {
    borderWidth: 1.5,
    borderColor: '#e8ecf4',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#f8f9fc',
    fontSize: 15,
    color: '#1a1f2e',
    marginBottom: 14,
  },

  // Time chips
  timeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
    gap: 8,
  },

  timeChip: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
    borderRadius: 12,
    backgroundColor: '#f4f6fb',
    borderWidth: 1.5,
    borderColor: 'transparent',
  },

  timeChipActive: {
    backgroundColor: '#eef2ff',
    borderColor: '#6c7ef7',
  },

  timeIcon: {
    fontSize: 16,
    marginBottom: 2,
  },

  timeLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: '#8a92a6',
    letterSpacing: 0.2,
  },

  timeLabelActive: {
    color: '#6c7ef7',
  },

  // Image upload
  imageBtn: {
    marginBottom: 16,
    borderRadius: 12,
    overflow: 'hidden',
  },

  previewImage: {
    width: '100%',
    height: 120,
    borderRadius: 12,
  },

  imagePlaceholder: {
    height: 64,
    backgroundColor: '#f4f6fb',
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#e8ecf4',
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
  },

  imagePlaceholderIcon: {
    fontSize: 18,
  },

  imagePlaceholderText: {
    fontSize: 13,
    color: '#8a92a6',
    fontWeight: '500',
  },

  // Add button
  addBtn: {
    backgroundColor: '#6c7ef7',
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: 'center',
  },

  addBtnText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 15,
    letterSpacing: 0.2,
  },

  // List
  listHeader: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4a5068',
    marginBottom: 10,
    letterSpacing: 0.1,
  },

  medicineCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    shadowColor: '#b0b8c9',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 3,
  },

  medicineImage: {
    width: 52,
    height: 52,
    borderRadius: 12,
    backgroundColor: '#f4f6fb',
  },

  medicineImageFallback: {
    width: 52,
    height: 52,
    borderRadius: 12,
    backgroundColor: '#f4f6fb',
    alignItems: 'center',
    justifyContent: 'center',
  },

  medicineInfo: {
    flex: 1,
    marginLeft: 14,
  },

  medicineName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1a1f2e',
    marginBottom: 5,
  },

  timeBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#f4f6fb',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },

  timeBadgeText: {
    fontSize: 11,
    color: '#6c7ef7',
    fontWeight: '600',
  },

  deleteBtn: {
    width: 30,
    height: 30,
    borderRadius: 8,
    backgroundColor: '#fff0f0',
    alignItems: 'center',
    justifyContent: 'center',
  },

  deleteIcon: {
    fontSize: 11,
    color: '#e05c5c',
    fontWeight: '700',
  },
});