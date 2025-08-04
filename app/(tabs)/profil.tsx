import ProfileCard from '@/Components/ProfileCard'
import { useAuth } from '@/context/authContext'
import React from 'react'
import { StyleSheet, View } from 'react-native'

const profil = () => {

  const {user} = useAuth();

  return (
    <View style={styles.container}>
      <ProfileCard userId={user?.id}/>
    </View>
  )
}

export default profil

const styles = StyleSheet.create({
  container : {
    flex : 1
  }
})