import { Colors } from '@/Color'
import Followers from '@/Components/followers'
import Following from '@/Components/following'
import { supabase } from '@/supabase'
import { router, useLocalSearchParams } from 'expo-router'
import { ArrowLeft } from 'lucide-react-native'
import React, { useEffect, useState } from 'react'
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native'

const listFollow = () => {
  const [ecran, setEcran] = useState<"Followers" | "Following">("Following")
  const [user, setUser] = useState<any>(null)
  const params = useLocalSearchParams()

  useEffect(()=>{
    const getMyUser = async(id : any) => {
      const {data, error} = await supabase.from('users').select('*').eq("id", id).single()
      if(error) console.error("Erreur pour recuperer le username");
      setUser(data)
    }
    getMyUser(params.userId)
  }, [])

  const renderItem = () => {
    switch(ecran) {
      case "Followers": 
        return <Followers userId={params.userId}/>
      
      case "Following": 
        return <Following userId={params.userId}/>
    }
  }
  
  return (
    <SafeAreaView style={styles.container}>
      {/* Header Simple */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <ArrowLeft size={24} color={Colors.black} />
        </TouchableOpacity>
        
        <Text style={styles.headerTitle}>@{user?.username}</Text>
        
        <View style={styles.placeholder} />
      </View>

      {/* Navigation par onglets simple */}
      <View style={styles.tabsContainer}>
        <TouchableOpacity
          style={[
            styles.tab,
            ecran === "Followers" && styles.activeTab
          ]}
          onPress={() => setEcran("Followers")}
        >
          <Text style={[
            styles.tabText,
            ecran === "Followers" && styles.activeTabText
          ]}>
            Abonnés 
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[
            styles.tab,
            ecran === "Following" && styles.activeTab
          ]}
          onPress={() => setEcran("Following")}
        >
          <Text style={[
            styles.tabText,
            ecran === "Following" && styles.activeTabText
          ]}>
          Abonnements
          </Text>
        </TouchableOpacity>
      </View>

      {/* Contenu avec vos composants */}
      <View style={styles.content}>
        {renderItem()}
      </View>
    </SafeAreaView>
  )
}

export default listFollow

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF3EB",
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    backgroundColor: "#FFF3EB",
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.black,
  },
  placeholder: {
    width: 40, // Pour équilibrer le layout
  },
  tabsContainer: {
    flexDirection: 'row',
    backgroundColor: "#FFF3EB",
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray[200],
  },
  tab: {
    flex: 1,
    flexDirection:'row',
    alignItems: 'center',
    justifyContent:'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: Colors.primary,
  },
  tabText: {
    fontSize: 16,
    fontWeight: '500',
    color: Colors.gray[600],
    marginBottom: 4,
  },
  activeTabText: {
    color: Colors.primary,
    fontWeight: '600',
  },
  tabCount: {
    fontSize: 14,
    color: Colors.gray[500],
  },
  activeTabCount: {
    color: Colors.primary,
    fontWeight: '500',
  },
  content: {
    flex: 1,
  },
})