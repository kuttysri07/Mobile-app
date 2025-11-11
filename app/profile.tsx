import { router } from 'expo-router';
import React from 'react';
import { Button, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context'; // Note: for Expo, SafeAreaView from safe-area-context

const Profile = () => {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: 'black', padding: 20 }}>
      <Text style={{ color: 'white', fontSize: 24, marginBottom: 20 }}>
        Profile Screen
      </Text>
      <Text style={{ color: 'white', marginBottom: 20 }}>
        Welcome to the Profile page! This is navigated from the home screen.
      </Text>
      <Button
        title="Go Back Home"
        onPress={() => router.back()}
        color="white"
      />

      <Button
        title="Go to Settings"
        onPress={() => router.push('/settings')}
        color="orange"
      />
    </SafeAreaView>
  );
};

export default Profile;
