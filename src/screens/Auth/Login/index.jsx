import React, { useState } from 'react';
import { Checkbox } from 'react-native-paper';
import Card from '../Components/Card';
import InputField from '../Components/InputField';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { login } from 'core/features/persistSlice';
import { useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { showSuccess } from '../../../components/Toast';

const Login = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateForm = () => {
    let isValid = true;

    setEmailError('');
    setPasswordError('');

    if (!email.trim()) {
      setEmailError('Email is required');
      isValid = false;
    } else if (!validateEmail(email)) {
      setEmailError('Please enter a valid email address');
      isValid = false;
    }

    if (!password.trim()) {
      setPasswordError('Password is required');
      isValid = false;
    } else if (password.length < 6) {
      setPasswordError('Password must be at least 6 characters');
      isValid = false;
    }

    return isValid;
  };

  const onsubmit = () => {
    if (validateForm()) {
      const userData = {
        email: email,
        name: email.split('@')[0],
        id: Date.now(),
      };

      dispatch(login(userData));
      showSuccess('Login Successful', 'Welcome back!');
      navigation.navigate('HomeScreen');
    }
  };

  return (
    <View className="flex-1">
      <View
        className="justify-center flex-1 p-8">
        <Card
          socialIcons
          buttonText="Sign In"
          title="Welcome Back"
          subtitle="Kindly login to your account"
          onPress={onsubmit}
          loading={false}
          disabled={false}>
          <InputField
            value={email}
            placeholder="Email Address"
            onChangeText={setEmail}
          />
          {emailError ? <Text style={{ color: 'red', fontSize: 12, marginTop: 4 }}>{emailError}</Text> : null}

          <InputField
            value={password}
            secureTextEntry
            placeholder="Password"
            onChangeText={setPassword}
          />
          {passwordError ? <Text style={{ color: 'red', fontSize: 12, marginTop: 4 }}>{passwordError}</Text> : null}

          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center">
              <Checkbox
                status={rememberMe ? 'checked' : 'unchecked'}
                onPress={() => setRememberMe(!rememberMe)}
                color="#4f46e5"
              />
              <Text className="text-gray-600">Remember me</Text>
            </View>

            <TouchableOpacity onPress={() => {
              Alert.alert('Forgot Password', 'This feature will be implemented soon.');
            }}>
              <Text className="text-gray-600">Forgot Password?</Text>
            </TouchableOpacity>
          </View>
        </Card>
      </View>
    </View>
  );
};

export default Login;
