import React from 'react';
import { TextInput } from 'react-native';

const InputField = ({ placeholder, secureTextEntry, value, onChangeText }) => {
  return (
    <TextInput
      placeholder={placeholder}
      placeholderTextColor="#999"
      secureTextEntry={secureTextEntry}
      value={value}
      onChangeText={onChangeText}
      className="px-5 py-3 mb-5 text-black border border-gray-300 rounded-full"
    />
  );
};

export default InputField;
