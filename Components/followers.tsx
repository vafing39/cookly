import { supabase } from "@/supabase";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";

import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

// 🔹 Exemple de données fictives
const followersData = [
  {
    id: "1",
    fullName: "Antonio Santana",
    username: "@antonio_santana",
    avatar: require("@/assets/images/chefs/profile.png"),
    isFollowing: true,
  },
  {
    id: "2",
    fullName: "Laura Gomez",
    username: "@laura_gmz",
    avatar: require("@/assets/images/chefs/profile.png"),
    isFollowing: false,
  },
  // Ajoute autant d'items que nécessaire...
];

const Followers = ({userId}) => {
    const [listUser, setListUser] = useState<any[]>([]);
    const [followers, setFollowers] = useState<any>(null);
    const router = useRouter();
  
    useEffect(()=>{
      const getFollowing = async(id : any) => {
        const {data, error} = await supabase.from('abonnements').select('userId').eq('follow_uid',id)
        if(error || !data) console.error("Problème lors de la recuperation des users",error)
        setFollowers(data)
      }
      getFollowing(userId)
    }, [])  
    
    useEffect(() => {
      const fetchUsers = async () => {
        if (!followers || followers.length === 0) return;
  
        const usersFetched: any[] = [];
  
        for (const item of followers) {
          const { data, error } = await supabase
            .from('users')
            .select("*")
            .eq('id', item.userId)
            .single(); // ← important si tu attends un seul user
  
          if (error) {
            console.error("Erreur récupération user:", error.message);
          } else if (data) {
            usersFetched.push(data);
          }
        }
  
        setListUser(usersFetched);
      };
  
      fetchUsers();
    }, [followers]);


  const renderItem = ({ item }) => (
      <View style={styles.followerContainer}>
        <TouchableOpacity style={{flexDirection:'row', alignItems:'center'}} /* onPress={()=> router.push(`/userScreen?userId=${item.id}`)} */>
          <Image source={item.avatar} style={styles.avatar} />
          <View>
            <Text style={styles.username}>@{item.username}</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.followButton,
            item.isFollowing ? styles.unfollow : styles.follow,
          ]}
        >
          <Text
            style={[
              styles.buttonText,
              { color: item.isFollowing ? "#000" : "#fff" },
            ]}
          >
            {item.isFollowing ? "Suivre" : "Retirer"}
          </Text>
        </TouchableOpacity>
      </View>
    );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Liste complète des abonnés</Text>
      <FlatList
        data={listUser}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default Followers;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF3EB",
    paddingHorizontal: 20,
    paddingTop: 15,
  },
  title: {
    fontSize: 15,
    marginBottom: 20,
  },
  followerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
    backgroundColor: "#F9E3D5",
    padding: 12,
    borderRadius: 12,
    justifyContent:'space-between'
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    marginRight: 12,
  },
  userInfo: {
    flex: 1,
  },
  fullName: {
    fontSize: 16,
    fontWeight: "600",
  },
  username: {
    fontSize: 14,
    color: "#666",
  },
  followButton: {
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
  },
  follow: {
    backgroundColor: "#000",
    borderColor: "#000",
  },
  unfollow: {
    backgroundColor: "#fff",
    borderColor: "#000",
  },
  buttonText: {
    fontSize: 14,
    fontWeight: "500",
  },
});
