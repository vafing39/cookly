import { useLocalSearchParams } from 'expo-router'
import React from 'react'
import { Modal, StyleSheet, Text, View } from 'react-native'

const Commentaires = () => {

    const id = useLocalSearchParams()

  return (
    <View>
      <Text>Commentaire</Text>
      <Modal 
      animationType="slide"
      />
    </View>
  )
}

export default Commentaires

const styles = StyleSheet.create({})