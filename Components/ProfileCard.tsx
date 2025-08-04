import { Colors } from '@/Color';
import { Colors2 } from '@/constantes/Colors2';
import { useAuth } from '@/context/authContext';
import { supabase } from '@/supabase';
import { RecipeForm } from '@/types/types';
import { BookOpen, Camera, Grid, Heart, MessageCircle, MoreHorizontal, Plus, Share } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { Dimensions, FlatList, Image, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');
const GRID_ITEM_SIZE = (width - 60) / 3; // 3 colonnes avec espacement
const GRID_RECIPE_SIZE = (width - 60) / 2;
const mockUser = {
    id: '1',
    email: 'chef.master@example.com',
    username: 'chef_master',
    avatar_url: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
    bio: '👨‍🍳 Chef passionné | 🌟 Créateur de saveurs | 📍 Paris, France\n✨ Partage mes recettes favorites avec vous',
    created_at: '2024-01-01',
    updated_at: '2024-01-01',
    follower_count: 12500,
    following_count: 890,
    verified: true
  };

  const mockGridRecipes = [
    { id: '1', image_url: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop', likes: 234 },
    { id: '2', image_url: 'https://images.pexels.com/photos/1126728/pexels-photo-1126728.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop', likes: 567 },
    { id: '3', image_url: 'https://images.pexels.com/photos/1640770/pexels-photo-1640770.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop', likes: 123 },
    { id: '4', image_url: 'https://images.pexels.com/photos/539451/pexels-photo-539451.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop', likes: 890 },
    { id: '5', image_url: 'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop', likes: 445 },
    { id: '6', image_url: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop', likes: 678 },
    { id: '7', image_url: 'https://images.pexels.com/photos/361184/asparagus-steak-veal-steak-veal-361184.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop', likes: 234 },
    { id: '8', image_url: 'https://images.pexels.com/photos/725991/pexels-photo-725991.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop', likes: 567 },
    { id: '9', image_url: 'https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop', likes: 123 },
  ];


const ProfileCard = ({userId}:{userId:any}) => {
        const [userRecipes, setUserRecipes] = useState<any>([]);
        const [activeTab, setActiveTab] = useState<'grid' | 'recipes' | 'favorites'>('grid');
        const [loading, setLoading] = useState(false);
        const [recipe, setRecipe] = useState<any>(null);
        const {signOut} = useAuth();

    //Format number
      const formatNumber = (num: number): string => {
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M`;
    } else if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K`;
    }
    return num.toString();
  };


  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Chargement...</Text>
        </View>
      </SafeAreaView>
    );
  }

  useEffect(()=>{
    const fetchData = async () => {
        //Recuperer toutes les recettes
        const {data : dataRecipe, error : errorRecipe} = await supabase.from('recettes').select('*').eq("userId",userId)
        if(errorRecipe) console.error("Recuperation des recettes impossibles", errorRecipe.message)
        setRecipe(dataRecipe)
    }
    fetchData();
  },[])

  const RenderRecipe = ({item}:{item:RecipeForm}) => {
    return (
        <View style={{width:width/2, height:300, alignSelf:'center', padding:10, marginTop:20, position:'relative'}}>
            <View style={{width:"100%", height:"90%"}}>
                <Image source={{uri:item.image_uri}} style={{width:"100%", height:"100%"}}/>
            </View >
            <View>
            <Text>{item.title}</Text>
            <Text>{item.description}</Text>
            <Text>{item.cook_time}</Text>
            </View>
        </View>
    )
  }

  const RenderFavoris = () => {
    return (
        <View>
            
        </View>
    )
  }

  const RenderGallerie = ({item}:{item:RecipeForm}) => {
    return (
        <View style={styles.gridItem}>
            <Image source={{uri : item.image_uri}} style={styles.gridImage}/>
            <View>
                <Text>{item.title}</Text>
            </View>
        </View>
    )
  }

  const onSignOut = () => {
    signOut();
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: 100 }} keyboardShouldPersistTaps="handled">
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.usernameContainer}>
            <Text style={styles.username}>Vafing</Text>
          </TouchableOpacity>
          
          <View style={styles.headerActions}>
            <TouchableOpacity style={styles.headerButton}>
              <Plus size={24} color={Colors.primaryDark} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.headerButton} onPress={()=>onSignOut()}>
              <MoreHorizontal size={24} color={Colors.primaryDark} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Profile Info */}
        <View style={styles.profileSection}>
          <View style={styles.profileHeader}>
            <View style={styles.avatarContainer}>
              <Image 
                source={{ uri: mockUser.avatar_url }} 
                style={styles.avatar} 
              />
              <View style={styles.avatarBorder} />
              <TouchableOpacity style={styles.addStoryButton}>
                <Plus size={16} color={Colors.white} />
              </TouchableOpacity>
            </View>
            
            <View style={styles.statsContainer}>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>30</Text>
                <Text style={styles.statLabel}>Publications</Text>
              </View>
              <TouchableOpacity style={styles.statItem}>
                <Text style={styles.statNumber}>{formatNumber(10000)}</Text>
                <Text style={styles.statLabel}>Abonnés</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.statItem}>
                <Text style={styles.statNumber}>{formatNumber(5000)}</Text>
                <Text style={styles.statLabel}>Abonnements</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.bioSection}>
            <Text style={styles.displayName}>Chef Master</Text>
            <Text style={styles.bio}>{mockUser.bio}</Text>
          </View>

          <View style={styles.actionButtons}>
            <TouchableOpacity style={styles.editProfileButton}>
              <Text style={styles.editProfileText}>Modifier le profil</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.shareProfileButton}>
              <Share size={16} color={Colors.white} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.contactButton}>
              <MessageCircle size={16} color={Colors.white} />
            </TouchableOpacity>
          </View>

          {/* Stories Highlights */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.highlightsContainer}>
            <TouchableOpacity style={styles.highlightItem}>
              <View style={styles.highlightCircle}>
                <Camera size={24} color={Colors2.gray[400]} />
              </View>
              <Text style={styles.highlightText}>Nouveau</Text>
            </TouchableOpacity>
            
            {['Desserts', 'Plats', 'Astuces', 'Live'].map((highlight, index) => (
              <TouchableOpacity key={index} style={styles.highlightItem}>
                <Image 
                  source={{ uri: mockGridRecipes[index]?.image_url }} 
                  style={styles.highlightImage} 
                />
                <Text style={styles.highlightText}>{highlight}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'grid' && styles.activeTab]}
            onPress={() => setActiveTab('grid')}
          >
            <Grid size={20} color={activeTab === 'grid' ? Colors.black : Colors.gray[400]} />
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.tab, activeTab === 'recipes' && styles.activeTab]}
            onPress={() => setActiveTab('recipes')}
          >
            <BookOpen size={20} color={activeTab === 'recipes' ? Colors.black : Colors.gray[400]} />
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.tab, activeTab === 'favorites' && styles.activeTab]}
            onPress={() => setActiveTab('favorites')}
          >
            <Heart size={20} color={activeTab === 'favorites' ? Colors.black : Colors.gray[400]} />
          </TouchableOpacity>
        </View>

            {/* Content */}
        <View style={styles.content}>
          {activeTab === 'grid' ? (
            <FlatList
              data={mockGridRecipes}
              keyExtractor={(item) => item.id}
              renderItem={({item})=><RenderGallerie item={item}/>}
              numColumns={3}
              key={activeTab}
              scrollEnabled={false}
              contentContainerStyle={styles.gridContainer}
              columnWrapperStyle={styles.gridRow}
            />
          ) : activeTab === 'recipes' ? (
            recipe?.length > 0 ? (
              <FlatList
                data={recipe}
                key={activeTab}
                numColumns={2}
                renderItem={({item}:{item:RecipeForm})=><RenderRecipe item={item}/>}
                keyExtractor={(item) => item.id.toString()}
                scrollEnabled={false}
                contentContainerStyle={{paddingBottom:100, marginTop:20}}
              />
            ) : (
              <View style={styles.emptyState}>
                <BookOpen size={48} color={Colors.gray[300]} />
                <Text style={styles.emptyStateText}>
                  Vous n'avez pas encore publié de recettes
                </Text>
              </View>
            )
          ) : (
            <View style={styles.emptyState}>
              <Heart size={48} color={Colors.gray[300]} />
              <Text style={styles.emptyStateText}>
                Aucune recette dans vos favoris
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default ProfileCard


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: Colors.gray[500],
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  usernameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  username: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.black,
    marginRight: 8,
  },
  verifiedBadge: {
    backgroundColor: Colors.primary,
    borderRadius: 10,
    padding: 2,
  },
  headerActions: {
    flexDirection: 'row',
    gap: 16,
  },
  headerButton: {
    padding: 4,
  },
  profileSection: {
    paddingHorizontal: 20,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 24,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
  },
  avatarBorder: {
    position: 'absolute',
    top: -3,
    left: -3,
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 3,
    borderColor: Colors.primary,
  },
  addStoryButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: Colors.primary,
    borderRadius: 12,
    padding: 4,
    borderWidth: 3,
    borderColor: Colors.white,
  },
  statsContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.black,
  },
  statLabel: {
    fontSize: 14,
    color: Colors.gray[600],
    marginTop: 2,
  },
  bioSection: {
    marginBottom: 16,
  },
  displayName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.black,
    marginBottom: 4,
  },
  bio: {
    fontSize: 14,
    color: Colors.black,
    lineHeight: 20,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 20,
  },
  editProfileButton: {
    flex: 1,
    backgroundColor: Colors.primary,
    borderRadius: 8,
    paddingVertical: 8,
    alignItems: 'center',
  },
  editProfileText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.white,
  },
  shareProfileButton: {
    backgroundColor: Colors.primary,
    borderRadius: 8,
    padding: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  contactButton: {
    backgroundColor: Colors.primary,
    borderRadius: 8,
    padding: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  highlightsContainer: {
    marginBottom: 20,
  },
  highlightItem: {
    alignItems: 'center',
    marginRight: 16,
  },
  highlightCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.gray[100],
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    borderWidth: 2,
    borderColor: Colors.gray[200],
  },
  highlightImage: {
    width: 64,
    height: 64,
    borderRadius: 32,
    marginBottom: 8,
    borderWidth: 2,
    borderColor: Colors.gray[200],
  },
  highlightText: {
    fontSize: 12,
    color: Colors.black,
    textAlign: 'center',
  },
  tabContainer: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: Colors.gray[200],
  },
  tab: {
    flex: 1,
    paddingVertical: 16,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: Colors.black,
  },
  gridContainer: {
    paddingHorizontal: 20,
  },
  gridRow: {
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  gridItem: {
    width: GRID_ITEM_SIZE,
    height: GRID_ITEM_SIZE,
    position: 'relative',
  },
  gridImage: {
    width: '100%',
    height: '100%',
    borderRadius: 4,
  },
  gridOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    opacity: 0,
    borderRadius: 4,
  },
  gridStats: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  gridStatsText: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 4,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
    paddingHorizontal: 40,
  },
  emptyStateText: {
    fontSize: 16,
    color: Colors.gray[500],
    textAlign: 'center',
    marginTop: 16,
  },
});