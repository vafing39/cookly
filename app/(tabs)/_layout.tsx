import { Colors } from "@/Color";
import "@/global.css";
import { Tabs, useRouter } from "expo-router";
import {
  BellPlus,
  CircleFadingPlus,
  Play,
  Search,
  User
} from "lucide-react-native";
import React from "react";

export default function TabLayout() {
  const navigation = useRouter();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#F2894F",
        tabBarInactiveTintColor: Colors.white,
        tabBarStyle: {
          backgroundColor: Colors.black,
          height: 80,
          paddingTop: 5,
          elevation: 0,
          borderTopWidth: 0,
          
        },
        tabBarLabelStyle : {
          marginTop:8,
          fontSize:12
        }

      }}
    >
      <Tabs.Screen
        name="reels"
        options={{
          title: "Home",
          headerShown: false,
          tabBarIcon: ({ color }) => (
            <Play size={28} color={color}/>
          ),
        }}
      />
      <Tabs.Screen
        name="rechercher"
        options={{
          title: "Rechercher",
          tabBarIcon: ({ color }) => (
            <Search size={28} color={color}/>
          ),
        }}
      />
      <Tabs.Screen
        name="ajoutRecette"
        options={{
          title: "Créer",
          tabBarIcon: ({ color }) => (
            <CircleFadingPlus size={30} color={color}/>
          ),
        }}
      />
      <Tabs.Screen
        name="notifications"
        options={{
          title: "Notifications",
          tabBarIcon: ({ color }) => (
            <BellPlus size={28} color={color}/>
          ),
        }}
        
      />
      <Tabs.Screen
        name="profil"
        options={{
          title: "Profil",
          tabBarIcon: ({ color }) => (
            <User size={28} color={color}/>
          ),
        }}
      />
    </Tabs>
  );
}
