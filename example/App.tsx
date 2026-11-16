import React from 'react';
import { Button, Card, HyperUIProvider } from 'react-native-hyper-ui';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <HyperUIProvider mode="system">
        <SafeAreaView style={{ flex: 1, padding: 24 }}>
          <Card><Button type="primary" onPress={() => {}}>开始阅读</Button></Card>
        </SafeAreaView>
      </HyperUIProvider>
    </GestureHandlerRootView>
  );
}
