import { curbside, delivery, inStorePickUp } from '@/assets';
import InputText from '@/src/component/input/InputText';
import PreferenceOption from '@/src/component/preference/preferenceOption';
import DateTimePicker from '@react-native-community/datetimepicker';
import React from 'react';
import { Button, Platform, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from './styles';

export default function Design({
  handleSubmit,
  onChangeIOS,
  onChangeAndroidDate,
  onChangeAndroidTime,
  selectedType,
  setSelectedType,
  showDatePicker,
  showTimePicker,
  setShowDatePicker,
  setShowTimePicker,
  address,
  setAddress,
  carDesc,
  setCarDesc,
  date,
  error,
}: any) {
  return (
    <SafeAreaView style={styles.safearea}>
      <View style={styles.container}>
        <Text style={styles.title}>Select Your Preference</Text>

        <View style={styles.row}>
          <PreferenceOption
            label="In-store"
            image={inStorePickUp}
            selected={selectedType === 'in-store'}
            onSelect={() => setSelectedType('in-store')}
          />
          <PreferenceOption
            label="Delivery"
            image={delivery}
            selected={selectedType === 'delivery'}
            onSelect={() => setSelectedType('delivery')}
          />
          <PreferenceOption
            label="Curbside"
            image={curbside}
            selected={selectedType === 'curbside'}
            onSelect={() => setSelectedType('curbside')}
          />
        </View>

        {selectedType === 'delivery' && (
          <InputText placeholder="Enter delivery address" value={address} onChangeText={setAddress} />
        )}
        {selectedType === 'curbside' && (
          <InputText placeholder="Enter car description" value={carDesc} onChangeText={setCarDesc} />
        )}

        <View style={styles.dateContainer}>
          <Text style={styles.title}>Select Date & Time</Text>
          <View style={styles.dateTime}>
            {Platform.OS === 'ios' ? (
              <DateTimePicker
                value={date || new Date(Date.now() + 60 * 60 * 1000)}
                mode="datetime"
                display="spinner"
                onChange={onChangeIOS}
                minimumDate={new Date(Date.now() + 60 * 60 * 1000)}
                style={{ width: '100%' }}
              />
            ) : (
              <>
                <Button title="Pick Date" onPress={() => setShowDatePicker(true)} />
                <Button title="Pick Time" onPress={() => setShowTimePicker(true)} />
              </>
            )}

            {showDatePicker && Platform.OS === 'android' && (
              <DateTimePicker
                value={date || new Date()}
                mode="date"
                display="default"
                onChange={onChangeAndroidDate}
                minimumDate={new Date(Date.now() + 60 * 60 * 1000)}
              />
            )}

            {showTimePicker && Platform.OS === 'android' && (
              <DateTimePicker
                value={date || new Date()}
                mode="time"
                display="default"
                onChange={onChangeAndroidTime}
              />
            )}
          </View>


          {date && <Text style={styles.dateText}>Selected: {date.toLocaleString()}</Text>}
        </View>

        {error ? <Text style={styles.err}>{error}</Text> : null}

        
      </View>
      <View style={styles.btn}>
        <Button title="Continue" onPress={handleSubmit} />
      </View>
      
    </SafeAreaView>
  );
}
