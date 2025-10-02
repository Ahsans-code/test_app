// src/components/Card.js
import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { Button } from 'react-native-paper';

const Card = ({
  title,
  subtitle,
  buttonText,
  onPress,
  socialIcons,
  children,
  loading,
  disabled,
}) => {
  return (
    <View className="w-full px-5 py-8 mb-5 shadow-xl bg-white/85 rounded-2xl">
      <Text className="text-2xl font-bold text-black">{title}</Text>
      <Text className="mb-5 text-sm text-gray-600">{subtitle}</Text>

      {children}

      <Button
        mode="contained"
        className="mt-5 bg-blue-600 rounded-full"
        loading={loading}
        disabled={disabled}
        onPress={onPress}>
        {buttonText}
      </Button>
      {socialIcons && (
        <View className="flex-row items-center mt-5 mb-20">
          <Text className="mr-2 text-gray-600">Or Sign up with</Text>
          <TouchableOpacity>
            <Image
              source={require('assets/Images/Google.png')}
              className="w-10 h-10 ml-2"
            />
          </TouchableOpacity>
          <TouchableOpacity>
            <Image
              source={require('assets/Images/Facebook.png')}
              className="w-10 h-10 ml-2"
            />
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

export default Card;
