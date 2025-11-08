import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity } from 'react-native';

interface PreferenceOptionProps {
  label: string;
  image: any;
  selected: boolean;
  onSelect: () => void;
}

const PreferenceOption: React.FC<PreferenceOptionProps> = ({
  label,
  image,
  selected,
  onSelect,
}) => {
  return (
    <TouchableOpacity
      style={[styles.option, selected && styles.selected]}
      onPress={onSelect}
      activeOpacity={0.8}
    >
      <Image source={image} style={styles.image} resizeMode="contain" />
      <Text style={[styles.label, selected && styles.selectedLabel]}>{label}</Text>
    </TouchableOpacity>
  );
};

export default PreferenceOption;

const styles = StyleSheet.create({
  option: {
    flex: 1,
    alignItems: 'center',
    padding: 16,
    marginHorizontal: 5,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    backgroundColor: '#fff',
  },
  selected: {
    borderColor: '#007AFF',
    backgroundColor: '#E8F0FE',
  },
  image: {
    width: 100,
    height: 60,
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    color: '#333',
  },
  selectedLabel: {
    color: '#007AFF',
    fontWeight: '600',
  },
});
