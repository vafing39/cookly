import { Colors } from "@/Color";
import React, { useEffect, useState } from "react";
import {
  Dimensions,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

import { supabase } from "@/supabase";
import { useRouter } from "expo-router";
import { Search } from "lucide-react-native";

const {width} = Dimensions.get("screen")
const _width = width * 0.9
const _height = _width / 8

export default function DiscoverScreen() {
  const [searchQuery, setSearchQuery] = useState("");
  const [users, setUsers] = useState<any>();
  const [filteredUsers, setFilteredUsers] = useState<any[]>([]);
  const router = useRouter()

  useEffect(()=>{
    const getUsers = async () => {
      const {data,error} = await supabase.from('users').select('*');
      if(error) console.error("Recuperation des utilisateurs echouée",error.message)
      setUsers(data || [])
    setFilteredUsers(data || [])
    }

    getUsers()

  }, [])

 useEffect(() => {
    if (!searchQuery) {
      setFilteredUsers(users);
    } else {
      const filtered = users.filter((user) =>
        user.username?.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredUsers(filtered);
    }
  }, [searchQuery, users]);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        <View style={{justifyContent:'center', alignItems:"center", display:'flex', flexDirection:'row', marginBottom:20}}>
          <TextInput 
            placeholder="Rechercher un user"
            placeholderTextColor={Colors.primaryDark}
            onChangeText={(texte) => setSearchQuery(texte)}
            value={searchQuery}
            style={styles.input}
                  />
          <Search size={35} color={Colors.primaryDark} style={styles.searchButton}/>
        </View>
        { searchQuery === ""?
        <View>
            
        </View>
        :
        <View style={{flex:1, paddingHorizontal:30 }}>
            {filteredUsers.map((item: any) => (
            <TouchableOpacity style={{flexDirection:'row', gap:10, marginBottom:10}} /* onPress={() => router.push(`/userScreen?userId=${item?.id}`) }*/>
              <View>
                <Image style={styles.avatar} source={{uri :"https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400"}}/>
              </View>
              <View style={{justifyContent:"center", alignItems:"center"}}>
                <Text key={item.id} style={{ color: Colors.primaryDark, paddingVertical: 5 }}>
                @{item.username}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    
  },
  scrollView: {
    flex: 1,
  },
  input: {
    backgroundColor : Colors.white,
    borderRadius : 30,
    width : _width,
    height : _height,
    paddingLeft : 20
  },
  searchButton : {
    marginLeft : -50,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 26,
  }
  
});
