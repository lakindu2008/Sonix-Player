import React from "react";
import { Tabs } from "expo-router";
import { StatusBar, StyleSheet, SafeAreaViewBase } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Feather from '@expo/vector-icons/Feather';

export default function RootLayout()  {
  return (
    <React.Fragment>
      <StatusBar />
      <Tabs screenOptions={{ 
         tabBarStyle:{
          backgroundColor:"rgb(22,22,22)"
         }
      }} >
        <Tabs.Screen name="index"  
        options={{
          headerShown:false,
          tabBarIcon: () => (
            <Feather name="music" size={24} color="white" />
          ),
          title:"Player",
          tabBarActiveTintColor:"white"
          }}/>

        <Tabs.Screen name="album"
         options={{
          headerShown:false,
          tabBarIcon: () => (
            <Ionicons name="albums-outline" size={24} color="white" />
          ),
          tabBarActiveTintColor:"white",
          title:"All Songs"
          }}/>
          <Tabs.Screen name="about" 
          options={{
            headerShown:false,
            tabBarIcon: () => (
              <Ionicons name="settings-outline" size={24} color="white" />
            ),
            tabBarActiveTintColor:"white",
            title:"About"
            }} />
     
      </Tabs>
    </React.Fragment>

  )
}

