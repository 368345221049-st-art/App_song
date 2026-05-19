// App.js
import React from 'react';
import { Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import HomeStack from './navigation/HomeStack';
import SettingsScreen from './screens/SettingsScreen';
import DeveloperScreen from './screens/DeveloperScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator 
        screenOptions={{ 
          headerShown: false,
          tabBarStyle: { backgroundColor: '#1E1E1E', borderTopWidth: 0 },
          tabBarActiveTintColor: '#1DB954',
          tabBarInactiveTintColor: '#B3B3B3'
        }}
      >
        <Tab.Screen  
          name="HomeTab"            
          component={HomeStack}
          options={{ 
            tabBarLabel: 'หน้าแรก', 
            tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 20 }}>🏠</Text> 
          }}
        />  
        <Tab.Screen
          name="SettingTab"  
          component={SettingsScreen}
          options={{ 
            tabBarLabel: 'ตั้งค่า',    
            tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 20 }}>⚙️</Text>
          }}
        />
        <Tab.Screen
          name="DeveloperTab"  
          component={DeveloperScreen}
          options={{ 
            tabBarLabel: 'ผู้จัดทำ',    
            tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 20 }}>👤</Text>
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}