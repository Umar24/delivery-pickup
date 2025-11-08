import { setPreference } from "@/src/redux/preferenceSlice";
import { useNavigation } from "@react-navigation/native";
import React, { useState } from "react";
import { Platform } from "react-native";
import { useDispatch } from "react-redux";
import Design from "./design";

const PreferenceScreen: React.FC = () => {
  const [selectedType, setSelectedType] = useState<'in-store' | 'delivery' | 'curbside' | null>(null);
  const [date, setDate] = useState<Date | null>(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [address, setAddress] = useState('');
  const [carDesc, setCarDesc] = useState('');
  const [error, setError] = useState('');

  const navigation = useNavigation();
  const dispatch = useDispatch();

  const onChangeIOS = (_: any, selectedDate?: Date) => {
    if (Platform.OS === 'ios') {
      if (selectedDate) setDate(selectedDate);
    }
  };

  const onChangeAndroidDate = (_: any, selectedDate?: Date) => {
    if (selectedDate) {
      const newDate = new Date(selectedDate);
      if (date) newDate.setHours(date.getHours(), date.getMinutes());
      setDate(newDate);
    }
    setShowDatePicker(false);
  };

  const onChangeAndroidTime = (_: any, selectedTime?: Date) => {
    if (selectedTime) {
      const newDate = new Date(date || new Date());
      newDate.setHours(selectedTime.getHours(), selectedTime.getMinutes());
      setDate(newDate);
    }
    setShowTimePicker(false);
  };

  const handleSubmit = () => {
  if (!selectedType) return setError('Please select a preference type.');

  if (
    (selectedType === 'delivery' && (
      !address.trim() || address.length < 8 || address.length > 120
    )) ||
    (selectedType === 'curbside' && (
      !carDesc.trim() || carDesc.length < 5 || carDesc.length > 120
    ))
  ) {
    return setError(
      selectedType === 'delivery'
        ? 'Please enter a valid delivery address (8–120 character).'
        : 'Please enter a valid car description (5–120 character).'
    );
  }

  if (!date) return setError('Please select date & time.');

  // Future date
  const minDate = new Date(Date.now() + 60 * 60 * 1000);
  if (date.getTime() < minDate.getTime()) {
    return setError('Please select a time at least 1 hour from now.');
  }

  setError('');
  dispatch(setPreference({
    type: selectedType,
    date: date.toLocaleString(),
    address,
    carDesc,
  }));

  navigation.navigate('Summary' as never);
};


  return (
    <Design
      handleSubmit={handleSubmit}
      onChangeIOS={onChangeIOS}
      onChangeAndroidDate={onChangeAndroidDate}
      onChangeAndroidTime={onChangeAndroidTime}
      selectedType={selectedType}
      setSelectedType={setSelectedType}
      showDatePicker={showDatePicker}
      showTimePicker={showTimePicker}
      setShowDatePicker={setShowDatePicker}
      setShowTimePicker={setShowTimePicker}
      address={address}
      setAddress={setAddress}
      carDesc={carDesc}
      setCarDesc={setCarDesc}
      date={date}
      error={error}
    />
  );
};

export default PreferenceScreen;
