import { Colors } from "@/Color";
import { useAuth } from "@/context/authContext";
import { Recipe } from "@/types/types";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  Bookmark,
  ChefHat,
  Clock,
  Heart,
  Play,
  Share,
  Star,
  Timer,
  Users
} from "lucide-react-native";
import React, { useEffect, useState } from "react";
import {
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";


// Mock recipe data
const MOCK_RECIPE: Recipe = {
  id: "1",
  title: "Risotto aux champignons et truffe",
  description: "Un risotto crémeux aux champignons de saison avec une pointe de truffe pour une expérience gastronomique exceptionnelle",
  image_url: "https://images.pexels.com/photos/6759875/pexels-photo-6759875.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
  prep_time: 15,
  cook_time: 25,
  servings: 4,
  difficulty: "medium",
  category: "Plats principaux",
  ingredients: [
    { id: "1", name: "Riz arborio", amount: "300", unit: "g" },
    { id: "2", name: "Champignons de Paris", amount: "250", unit: "g" },
    { id: "3", name: "Champignons shiitake", amount: "150", unit: "g" },
    { id: "4", name: "Bouillon de légumes", amount: "1", unit: "l" },
    { id: "5", name: "Vin blanc sec", amount: "150", unit: "ml" },
    { id: "6", name: "Oignon", amount: "1", unit: "pièce" },
    { id: "7", name: "Parmesan râpé", amount: "100", unit: "g" },
    { id: "8", name: "Beurre", amount: "50", unit: "g" },
    { id: "9", name: "Huile de truffe", amount: "2", unit: "c. à soupe" },
    { id: "10", name: "Persil frais", amount: "1", unit: "bouquet" },
  ],
  steps: [
    {
      id: "1",
      step_number: 1,
      instruction: "Faire chauffer le bouillon de légumes dans une casserole et le maintenir au chaud",
      timer_minutes: 5,
    },
    {
      id: "2",
      step_number: 2,
      instruction: "Nettoyer et émincer finement tous les champignons. Hacher l'oignon.",
    },
    {
      id: "3",
      step_number: 3,
      instruction: "Dans une grande poêle, faire revenir l'oignon dans un peu d'huile d'olive jusqu'à ce qu'il soit translucide",
      timer_minutes: 3,
    },
    {
      id: "4",
      step_number: 4,
      instruction: "Ajouter les champignons et les faire sauter jusqu'à évaporation de l'eau",
      timer_minutes: 5,
    },
    {
      id: "5",
      step_number: 5,
      instruction: "Ajouter le riz arborio et le nacrer en remuant pendant 2 minutes",
      timer_minutes: 2,
    },
    {
      id: "6",
      step_number: 6,
      instruction: "Verser le vin blanc et laisser évaporer en remuant constamment",
      timer_minutes: 2,
    },
    {
      id: "7",
      step_number: 7,
      instruction: "Ajouter le bouillon chaud louche par louche en remuant constamment jusqu'à absorption complète",
      timer_minutes: 18,
    },
    {
      id: "8",
      step_number: 8,
      instruction: "Incorporer le beurre, le parmesan et l'huile de truffe. Rectifier l'assaisonnement.",
    },
    {
      id: "9",
      step_number: 9,
      instruction: "Servir immédiatement dans des assiettes chaudes, garnir de persil frais et de copeaux de parmesan",
    },
  ],
  user_id: "1",
  user: {
    id: "1",
    email: "chef@example.com",
    username: "chef_master",
    avatar_url: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
    bio: "Chef passionné depuis 15 ans",
    created_at: "2023-01-01",
    follower_count: 1250,
    following_count: 180,
    nb_recipes: 30,
  },
  rating: 4.8,
  rating_count: 156,
  like_count: 342,
  comment_count: 67,
  created_at: "2024-01-15",
  is_liked: false,
  is_favorited: true,
};

export default function FoodScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [isLiked, setIsLiked] = useState(MOCK_RECIPE.is_liked);
  const [isFavorited, setIsFavorited] = useState(MOCK_RECIPE.is_favorited);
  const [activeStep, setActiveStep] = useState(0);
  const {getRecipe, recipe} = useAuth();

  useEffect(()=>{
    getRecipe(id)
  },[])

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return Colors.difficulty.easy;
      case 'medium': return Colors.difficulty.medium;
      case 'hard': return Colors.difficulty.hard;
      default: return Colors.gray[500];
    }
  };

  const getDifficultyText = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'Facile';
      case 'medium': return 'Moyen';
      case 'hard': return 'Difficile';
      default: return 'Moyen';
    }
  };

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Star key={i} size={16} color="#FFD700" fill="#FFD700" strokeWidth={2} />
      );
    }

    if (hasHalfStar) {
      stars.push(
        <Star key="half" size={16} color="#FFD700" fill="#FFD700" strokeWidth={2} />
      );
    }

    const remainingStars = 5 - Math.ceil(rating);
    for (let i = 0; i < remainingStars; i++) {
      stars.push(
        <Star key={`empty-${i}`} size={16} color={Colors.gray[300]} strokeWidth={2} />
      );
    }

    return stars;
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Hero Image */}
        <View style={styles.heroContainer}>
          <Image source={{ uri: MOCK_RECIPE.user.avatar_url }} style={styles.heroImage} />
          
          {/* Header Overlay */}
          <View style={styles.headerOverlay}>
            <TouchableOpacity style={styles.backButton}>
            </TouchableOpacity>
            
            <View style={styles.headerActions}>
            <View style={styles.headerActions}>
              <TouchableOpacity style={styles.actionButton}>
                <Share size={20} color={Colors.white} strokeWidth={2} />
              </TouchableOpacity>
            </View>
              <TouchableOpacity 
                style={styles.actionButton}
                onPress={() => setIsFavorited(!isFavorited)}
              >
                <Bookmark 
                  size={20} 
                  color={Colors.white} 
                  fill={isFavorited ? Colors.white : 'transparent'}
                  strokeWidth={2} 
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Recipe Info Overlay */}
          <View style={styles.recipeInfoOverlay}>
            <View style={styles.difficultyBadge}>
              <ChefHat size={14} color={Colors.white} strokeWidth={2} />
              <Text style={styles.difficultyText}>{getDifficultyText(recipe?.difficulty)}</Text>
            </View>
          </View>
        </View>

        {/* Content */}
        <View style={styles.content}>
          {/* Title and Rating */}
          <View style={styles.titleSection}>
            <Text style={styles.title}>{recipe?.title}</Text>
            <Text style={styles.description}>{recipe?.description}</Text>
            
            <View style={styles.ratingContainer}>
              <View style={styles.starsContainer}>
                {renderStars(MOCK_RECIPE.rating)}
              </View>
              <Text style={styles.ratingText}>
                {MOCK_RECIPE.rating} ({MOCK_RECIPE.rating_count} avis)
              </Text>
            </View>
          </View>

          {/* Chef Info */}
          <View style={styles.chefSection}>
            <Image source={{ uri: MOCK_RECIPE.user.avatar_url }} style={styles.chefAvatar} />
            <View style={styles.chefInfo}>
              <Text style={styles.chefName}>@{MOCK_RECIPE.user.username}</Text>
              <Text style={styles.chefBio}>{MOCK_RECIPE.user.bio}</Text>
            </View>
            <TouchableOpacity style={styles.followButton}>
              <Text style={styles.followButtonText}>Suivre</Text>
            </TouchableOpacity>
          </View>

          {/* Recipe Stats */}
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Clock size={20} color={Colors.accent} strokeWidth={2} />
              <Text style={styles.statLabel}>Préparation</Text>
              <Text style={styles.statValue}>{recipe?.prep_time} min</Text>
            </View>
            <View style={styles.statItem}>
              <Timer size={20} color={Colors.accent} strokeWidth={2} />
              <Text style={styles.statLabel}>Cuisson</Text>
              <Text style={styles.statValue}>{recipe?.cook_time} min</Text>
            </View>
            <View style={styles.statItem}>
              <Users size={20} color={Colors.accent} strokeWidth={2} />
              <Text style={styles.statLabel}>Portions</Text>
              <Text style={styles.statValue}>{recipe?.servings}</Text>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionButtonsContainer}>
            <TouchableOpacity 
              style={[styles.likeButton, isLiked && styles.likeButtonActive]}
              onPress={() => setIsLiked(!isLiked)}
            >
              <Heart 
                size={20} 
                color={isLiked ? Colors.white : Colors.accent} 
                fill={isLiked ? Colors.white : 'transparent'}
                strokeWidth={2} 
              />
              <Text style={[styles.likeButtonText, isLiked && styles.likeButtonTextActive]}>
                {isLiked ? 'Aimé' : 'J\'aime'} ({MOCK_RECIPE.like_count})
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.cookButton}
              onPress={() => router.push(`/cooking?recipeId${"Bonjour"}`)}
            >
              <Play size={20} color={Colors.white} fill={Colors.white} strokeWidth={2} />
              <Text style={styles.cookButtonText}>Commencer à cuisiner</Text>
            </TouchableOpacity>
          </View>

          {/* Ingredients */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Ingrédients</Text>
            <View style={styles.ingredientsList}>
              {recipe?.ingredients?.map((ingredient : any, index) => (
                <View key={ingredient.id} style={styles.ingredientItem}>
                  <View style={styles.ingredientBullet} />
                  <Text style={styles.ingredientText}>
                    <Text style={styles.ingredientAmount}>
                      {ingredient.amount} {ingredient.unit}
                    </Text>
                    {' '}de {ingredient.name}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          {/* Instructions */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Instructions</Text>
            <View style={styles.stepsList}>
              {recipe?.steps?.map((step, index) => (
                <TouchableOpacity 
                  key={step.id} 
                  style={[
                    styles.stepItem,
                    activeStep === index && styles.activeStepItem
                  ]}
                  onPress={() => setActiveStep(index)}
                >
                  <View style={[
                    styles.stepNumber,
                    activeStep === index && styles.activeStepNumber
                  ]}>
                    <Text style={[
                      styles.stepNumberText,
                      activeStep === index && styles.activeStepNumberText
                    ]}>
                      {step.step_number}
                    </Text>
                  </View>
                  <View style={styles.stepContent}>
                    <Text style={[
                      styles.stepInstruction,
                      activeStep === index && styles.activeStepInstruction
                    ]}>
                      {step.instruction}
                    </Text>
                    {step.timer_minutes && (
                      <View style={styles.stepTimer}>
                        <Timer size={14} color={Colors.accent} strokeWidth={2} />
                        <Text style={styles.stepTimerText}>{step.timer_minutes} min</Text>
                      </View>
                    )}
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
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
  heroContainer: {
    position: 'relative',
    height: 300,
  },
  heroImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  headerOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 10,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerActions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  recipeInfoOverlay: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
  },
  difficultyBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: 'flex-start',
    gap: 6,
  },
  difficultyText: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: '600',
  },
  content: {
    padding: 24,
  },
  titleSection: {
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.primary,
    marginBottom: 8,
    lineHeight: 34,
  },
  description: {
    fontSize: 16,
    color: Colors.textSecondary,
    lineHeight: 24,
    marginBottom: 16,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  starsContainer: {
    flexDirection: 'row',
    gap: 2,
  },
  ratingText: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  chefSection: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    padding: 16,
    borderRadius: 16,
    marginBottom: 24,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  chefAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
  },
  chefInfo: {
    flex: 1,
  },
  chefName: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.primary,
    marginBottom: 2,
  },
  chefBio: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  followButton: {
    backgroundColor: Colors.accent,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  followButtonText: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: '600',
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 8,
    marginBottom: 4,
    fontWeight: '500',
  },
  statValue: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.primary,
  },
  actionButtonsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 32,
  },
  likeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderWidth: 2,
    borderColor: Colors.accent,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
    gap: 8,
    flex: 1,
  },
  likeButtonActive: {
    backgroundColor: Colors.accent,
    borderColor: Colors.accent,
  },
  likeButtonText: {
    color: Colors.accent,
    fontSize: 14,
    fontWeight: '600',
  },
  likeButtonTextActive: {
    color: Colors.white,
  },
  cookButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.accent,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
    gap: 8,
    flex: 2,
    shadowColor: Colors.accent,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  cookButtonText: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: '700',
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.primary,
    marginBottom: 16,
  },
  ingredientsList: {
    gap: 12,
  },
  ingredientItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    padding: 16,
    borderRadius: 12,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  ingredientBullet: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.accent,
    marginRight: 12,
  },
  ingredientText: {
    fontSize: 16,
    color: Colors.text,
    flex: 1,
  },
  ingredientAmount: {
    fontWeight: '700',
    color: Colors.accent,
  },
  stepsList: {
    gap: 16,
  },
  stepItem: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    padding: 16,
    borderRadius: 16,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  activeStepItem: {
    backgroundColor: Colors.surfaceSecondary,
    borderWidth: 2,
    borderColor: Colors.accent,
  },
  stepNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.gray[200],
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  activeStepNumber: {
    backgroundColor: Colors.accent,
  },
  stepNumberText: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.gray[600],
  },
  activeStepNumberText: {
    color: Colors.white,
  },
  stepContent: {
    flex: 1,
  },
  stepInstruction: {
    fontSize: 16,
    color: Colors.text,
    lineHeight: 24,
    marginBottom: 8,
  },
  activeStepInstruction: {
    fontWeight: '500',
  },
  stepTimer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  stepTimerText: {
    fontSize: 14,
    color: Colors.accent,
    fontWeight: '600',
  },
});