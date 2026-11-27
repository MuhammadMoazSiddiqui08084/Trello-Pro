import 'react-native-gesture-handler';
import React, { useState, useEffect } from 'react';
import { View, ActivityIndicator, TouchableOpacity, Text, AppRegistry } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from './firebase';
import { colors } from './styles';

import AuthScreen from './screens/AuthScreen';
import PortfolioScreen from './screens/PortfolioScreen';
import KanbanScreen from './screens/KanbanScreen';
import TaskDetailScreen from './screens/TaskDetailScreen';

const Stack = createStackNavigator();

function MainAppNavigator() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (authenticatedUser) => {
      setUser(authenticatedUser);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.bgDark, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={colors.accentTeal} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: colors.cardDark,
            elevation: 0,
            shadowColor: 'transparent',
            borderBottomWidth: 1,
            borderBottomColor: colors.border,
          },
          headerTintColor: colors.textPrimary,
          headerTitleStyle: { fontWeight: '600', fontSize: 16 },
          cardStyle: { backgroundColor: colors.bgDark },
        }}
      >
        {user ? (
          <>
            <Stack.Screen 
              name="Portfolio" 
              component={PortfolioScreen} 
              options={{ 
                title: 'Pro Boards Portal',
                headerRight: () => (
                  <TouchableOpacity style={{ marginRight: 16 }} onPress={() => signOut(auth)}>
                    <Text style={{ color: colors.error, fontWeight: '600', fontSize: 14 }}>Sign Out</Text>
                  </TouchableOpacity>
                )
              }} 
            />
            <Stack.Screen name="Kanban" component={KanbanScreen} options={{ title: 'Sprint Kanban Matrix' }} />
            <Stack.Screen name="TaskDetail" component={TaskDetailScreen} options={{ title: 'Task Element Inspector' }} />
          </>
        ) : (
          <Stack.Screen name="Auth" component={AuthScreen} options={{ headerShown: false }} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

//Force register module name to match Expo's underlying bootstrap pointer
export default MainAppNavigator;
AppRegistry.registerComponent('main', () => MainAppNavigator);