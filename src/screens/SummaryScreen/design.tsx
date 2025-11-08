import React from 'react';
import { Button, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from './styles';

export default function SummaryScreen({
  handleSignOut,
  email,
  preference,
  onPressEdit,
}: any) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.label}>Email</Text>
          <Text style={styles.value}>{email}</Text>

          <Text style={styles.label}>Preference</Text>
          <Text style={styles.value}>{preference?.type}</Text>

          {preference?.address && (
            <>
              <Text style={styles.label}>Address</Text>
              <Text style={styles.value}>{preference.address}</Text>
            </>
          )}

          {preference?.carDesc && (
            <>
              <Text style={styles.label}>Car Description</Text>
              <Text style={styles.value}>{preference.carDesc}</Text>
            </>
          )}

          {preference?.date && (
            <>
              <Text style={styles.label}>Date & Time</Text>
              <Text style={styles.value}>{preference.date}</Text>
            </>
          )}
        </View>
      </View>
       <View style={styles.buttons}>
          <Button title="Edit" onPress={onPressEdit} />
          <Button title="Sign Out" color="red" onPress={handleSignOut} />
        </View>
    </SafeAreaView>
  );
}


