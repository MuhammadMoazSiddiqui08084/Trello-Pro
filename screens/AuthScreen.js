import React, { useState } from 'react';
import { SafeAreaView, View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase';
import { styles, colors } from '../styles';

export default function AuthScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);

  const handleAuthentication = async () => {
    if (!email.trim() || !password.trim()) return;
    try {
      if (isSignUp) {
        await createUserWithEmailAndPassword(auth, email.trim(), password);
      } else {
        await signInWithEmailAndPassword(auth, email.trim(), password);
      }
    } catch (error) {
      Alert.alert('Authentication Failure', error.message);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { justifyContent: 'center' }]}>
      <View style={styles.innerContainer}>
        <Text style={[styles.header, { fontSize: 28, textAlign: 'center' }]}>DevPulse Pro</Text>
        <Text style={[styles.subtitle, { textAlign: 'center', marginBottom: 32 }]}>Role-Aware Collaboration Architecture</Text>

        <View style={styles.card}>
          <TextInput style={styles.input} placeholder="Developer Email Identity" placeholderTextColor={colors.textSecondary} keyboardType="email-address" autoCapitalize="none" value={email} onChangeText={setEmail} />
          <TextInput style={styles.input} placeholder="Secure Pass Token Key" placeholderTextColor={colors.textSecondary} secureTextEntry autoCapitalize="none" value={password} onChangeText={setPassword} />
          
          <TouchableOpacity style={styles.buttonPrimary} onPress={handleAuthentication}>
            <Text style={styles.buttonText}>{isSignUp ? 'Generate System Credentials' : 'Authenticate Session Core'}</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity onPress={() => setIsSignUp(!isSignUp)}>
          <Text style={{ color: colors.accentTeal, textAlign: 'center', fontWeight: '500' }}>
            {isSignUp ? 'Existing Operator? Access Workspace Portal' : 'New Node? Initialize Account Profile'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}