import '@/global.css';
import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';



const tableau = {
  recettesPopulaire : ["Sandwich with boiled egg", "Fruity blueberry toast", "Attieke Piosson", "Alloco", "Ignames"]
}

const Recettes = () => {

const [recettesOn, setRecetteOn] = useState(false)
const [LiveOn, setLiveOn] = useState(false)
const [galerieOn, setGalerieOn] = useState(false)

function onClickRecette(){
    return [setRecetteOn(true), setLiveOn(false), setGalerieOn(false)]
}

function onClickLive (){
    return [setRecetteOn(false), setLiveOn(true),setGalerieOn(false)]
}

function onClickGalerie(){
    return [setRecetteOn(false), setLiveOn(false), setGalerieOn(true)]
}

  return (
    <View className='flex-1 bg-red-200'>
        <Text>Bonjour</Text>
        <View className="bg-red-900 w-[250px] h-[200px]">

        </View>
    </View>
  )
}

export default Recettes

const styles = StyleSheet.create({})