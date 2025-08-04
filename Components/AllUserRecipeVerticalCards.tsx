import { Colors } from '@/Color'
import { useAuth } from '@/context/authContext'
import { RecipeForm } from '@/types/types'
import { router } from 'expo-router'
import { Clock, Users } from 'lucide-react-native'
import React, { useEffect } from 'react'
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'

const AllUserRecipeVerticalCards = () => {

    const { user, getMesRecettes, mesRecettes } = useAuth();
    
      useEffect(() => {
        getMesRecettes(user?.id);
      }, []);

    const RenderItem = ({item}:{item:RecipeForm}) => {
        return (<TouchableOpacity
            key={item.id}
            style={styles.recipeCard}
            onPress={() => router.push(`/foodScreen?id=${item?.id}`)}
            >
            <Image source={{ uri: item.image_uri }} style={styles.recipeImage} />
            <View style={styles.recipeContent}>
                <Text style={styles.recipeTitle}>{item.title}</Text>
                <View style={styles.recipeStats}>
                <View style={styles.statItem}>
                    <Clock size={14} color={Colors.accent} strokeWidth={2} />
                    <Text style={styles.statText}>{item.cook_time} min</Text>
                </View>
                <View style={styles.statItem}>
                    <Users size={14} color={Colors.accent} strokeWidth={2} />
                    <Text style={styles.statText}>{item.servings} Personnes</Text>
                </View>
                {/* <View style={styles.statItem}>
                    <Star size={14} color="#FFD700" fill="#FFD700" strokeWidth={2} />
                    <Text style={styles.statText}>{recipe.rating}</Text>
                </View> */}
                </View>
            </View>
        </TouchableOpacity>)
    }

  return (
    <View style={styles.content}>
        <FlatList 
         data={mesRecettes}
         renderItem={({item}:{item:RecipeForm})=> <RenderItem item={item}/>}   
        />
    </View>
  )
}

export default AllUserRecipeVerticalCards

const styles = StyleSheet.create({
    content: {
        flex: 1,
        paddingHorizontal: 24,
        marginTop : 10

      },
    recipeCard: {
            flexDirection: 'row',
            backgroundColor: Colors.white,
            borderRadius: 16,
            marginBottom: 16,
            overflow: 'hidden',
            shadowColor: Colors.shadow,
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 2,
          },
          recipeImage: {
            width: 100,
            height: 100,
            resizeMode: 'cover',
          },
          recipeContent: {
            flex: 1,
            padding: 16,
          },
          recipeTitle: {
            fontSize: 16,
            fontWeight: '700',
            color: Colors.primary,
            marginBottom: 4,
          },
          recipeStats: {
            flexDirection: 'row',
            gap: 16,
          },
          statItem: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 4,
          },
          statText: {
            fontSize: 12,
            color: Colors.primaryLight,
            fontWeight: '500',
          },
})