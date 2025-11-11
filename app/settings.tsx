import { router } from 'expo-router';
import React from 'react';
import { Button, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const Settings = () => {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: 'black', padding: 20 }}>
      <Text style={{ color: 'white', fontSize: 24, marginBottom: 20 }}>
        Settings Screen
      </Text>
      <Text style={{ color: 'white', marginBottom: 20 }}>
        Configure your app preferences here.
      </Text>
      <Button
        title="Go Back"
        onPress={() => router.back()}
        color="gray"
      />
    </SafeAreaView>
  );
};

export default Settings;
