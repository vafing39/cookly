import { useAuth } from "@/context/authContext";
import { supabase } from "@/supabase";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";

import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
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


const Following = ({userId} : any) => {
  
  const [listUser, setListUser] = useState<any[]>([])
  const [following, setFollowing] = useState<any>(null)
  const router = useRouter()
  const {user} = useAuth()

  useEffect(()=>{
    const getFollowing = async(id : any) => {
      const {data, error} = await supabase.from('abonnements').select('follow_uid').eq('userId',id)
      if(error || !data) console.error("Problème lors de la recuperation des users",error)
      setFollowing(data)
    }
    getFollowing(userId)
  }, [])
  
  useEffect(() => {
    const fetchUsers = async () => {
      if (!following || following.length === 0) return;

      const usersFetched: any[] = [];

      for (const item of following) {
        const { data, error } = await supabase
          .from('users')
          .select("*")
          .eq('id', item.follow_uid)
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
  }, [following]); // ← ne se déclenche que si `following` change

  const onChange = (item)=>{
    if (item === user?.id){
      router.replace('/(tabs)/profil')
    }else{
      //router.push(`/userScreen?userId=${item}`)
    }
  }
  
  const renderItem = ({ item }) => (
    <View style={styles.followerContainer}>
      <TouchableOpacity style={{flexDirection:'row', alignItems:'center'}} onPress={()=> onChange(item.id)}>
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
      <Text style={styles.title}>Liste complète des abonnements</Text>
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

export default Following;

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
    width: 35,
    height: 35,
    borderRadius: 28,
    marginRight: 12,
  },
  username: {
    fontSize: 12,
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
    fontSize: 12,
    fontWeight: "500",
  },
});
