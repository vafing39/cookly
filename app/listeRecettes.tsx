import { Colors } from '@/Color';
import AllUserRecipeVerticalCards from '@/Components/AllUserRecipeVerticalCards';
import React from 'react';
import { StyleSheet, View } from 'react-native';

const listeRecettes = () => {

  return (
    <View style={styles.contener}>
      <AllUserRecipeVerticalCards />
    </View>
  )
}

export default listeRecettes

const styles = StyleSheet.create({
    contener : {
        flex : 1,
        backgroundColor : Colors.background,
    },
})