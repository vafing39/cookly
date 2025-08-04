import { Colors } from "@/Color";
import { useAuth } from "@/context/authContext";
import { Recipe } from "@/types/types";
import { useLocalSearchParams, useRouter } from "expo-router";
import { CircleAlert as AlertCircle, ArrowLeft, Check, ChefHat, Pause, Play, RotateCcw, Timer, Volume2, VolumeX } from "lucide-react-native";
import React, { useEffect, useState } from "react";
import {
  Dimensions,
  Image,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");

// Mock recipe data - same as recipe detail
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

export default function CookingMode() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [isSoundEnabled, setIsSoundEnabled] = useState(true);
  const [showIngredients, setShowIngredients] = useState(false);

    const {getRecipe, recipe} = useAuth();
  
    useEffect(()=>{
      getRecipe("a1141546-9926-4929-bfcc-33d472f838c7")
    },[])
  

  const currentStepData = recipe?.steps[currentStep];
  const totalSteps = recipe?.steps.length;
  const progress = ((currentStep + 1) / totalSteps) * 100;

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTimerRunning && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds(prev => {
          if (prev <= 1) {
            setIsTimerRunning(false);
            // Trigger notification sound/vibration
            triggerTimerComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timerSeconds]);

  const triggerTimerComplete = () => {
    // Platform-specific feedback
    if (Platform.OS !== 'web') {
      // Would use Haptics.notificationAsync() on mobile
    }
    // Visual feedback for web
  };

  const startTimer = (minutes: number) => {
    setTimerSeconds(minutes * 60);
    setIsTimerRunning(true);
  };

  const pauseTimer = () => {
    setIsTimerRunning(!isTimerRunning);
  };

  const resetTimer = () => {
    setIsTimerRunning(false);
    if (currentStepData.timer_minutes) {
      setTimerSeconds(currentStepData.timer_minutes * 60);
    }
  };

  const markStepComplete = () => {
    setCompletedSteps(prev => new Set([...prev, currentStep]));
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1);
      setTimerSeconds(0);
      setIsTimerRunning(false);
    }
  };

  const goToPreviousStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      setTimerSeconds(0);
      setIsTimerRunning(false);
    }
  };

  const goToNextStep = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1);
      setTimerSeconds(0);
      setIsTimerRunning(false);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const isLastStep = currentStep === totalSteps - 1;
  const isFirstStep = currentStep === 0;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.headerButton} onPress={() => router.back()}>
          <ArrowLeft size={24} color={Colors.white} strokeWidth={2} />
        </TouchableOpacity>
        
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Mode Cuisson</Text>
          <Text style={styles.headerSubtitle}>
            Étape {currentStep + 1} sur {totalSteps}
          </Text>
        </View>
        
        <TouchableOpacity 
          style={styles.headerButton}
          onPress={() => setIsSoundEnabled(!isSoundEnabled)}
        >
          {isSoundEnabled ? (
            <Volume2 size={24} color={Colors.white} strokeWidth={2} />
          ) : (
            <VolumeX size={24} color={Colors.white} strokeWidth={2} />
          )}
        </TouchableOpacity>
      </View>

      {/* Progress Bar */}
      <View style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${progress}%` }]} />
        </View>
        <Text style={styles.progressText}>{Math.round(progress)}%</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Recipe Image */}
        <View style={styles.imageContainer}>
          <Image source={{ uri: recipe?.user?.avatar_url }} style={styles.recipeImage} />
          <View style={styles.imageOverlay}>
            <TouchableOpacity 
              style={styles.ingredientsButton}
              onPress={() => setShowIngredients(!showIngredients)}
            >
              <ChefHat size={20} color={Colors.white} strokeWidth={2} />
              <Text style={styles.ingredientsButtonText}>Ingrédients</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Ingredients Panel */}
        {showIngredients && (
          <View style={styles.ingredientsPanel}>
            <Text style={styles.ingredientsPanelTitle}>Ingrédients nécessaires</Text>
            {recipe?.ingredients?.map((ingredient : any) => (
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
        )}

        {/* Current Step */}
        <View style={styles.stepContainer}>
          <View style={styles.stepHeader}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>{currentStep + 1}</Text>
            </View>
            <View style={styles.stepInfo}>
              <Text style={styles.stepTitle}>Étape {currentStep + 1}</Text>
              {currentStepData?.timer_minutes && (
                <View style={styles.stepDuration}>
                  <Timer size={16} color={Colors.accent} strokeWidth={2} />
                  <Text style={styles.stepDurationText}>
                    {currentStepData?.timer_minutes} minutes
                  </Text>
                </View>
              )}
            </View>
          </View>
          
          <Text style={styles.stepInstruction}>
            {currentStepData?.instruction}
          </Text>

          {/* Timer Section */}
          {currentStepData?.timer_minutes && (
            <View style={styles.timerSection}>
              <View style={styles.timerDisplay}>
                <Text style={styles.timerText}>
                  {timerSeconds > 0 ? formatTime(timerSeconds) : formatTime(currentStepData?.timer_minutes * 60)}
                </Text>
              </View>
              
              <View style={styles.timerControls}>
                <TouchableOpacity
                  style={styles.timerButton}
                  onPress={() => startTimer(currentStepData.timer_minutes)}
                  disabled={isTimerRunning}
                >
                  <Play size={20} color={Colors.white} strokeWidth={2} />
                </TouchableOpacity>
                
                <TouchableOpacity
                  style={[styles.timerButton, styles.timerButtonSecondary]}
                  onPress={pauseTimer}
                  disabled={timerSeconds === 0}
                >
                  {isTimerRunning ? (
                    <Pause size={20} color={Colors.accent} strokeWidth={2} />
                  ) : (
                    <Play size={20} color={Colors.accent} strokeWidth={2} />
                  )}
                </TouchableOpacity>
                
                <TouchableOpacity
                  style={[styles.timerButton, styles.timerButtonSecondary]}
                  onPress={resetTimer}
                >
                  <RotateCcw size={20} color={Colors.accent} strokeWidth={2} />
                </TouchableOpacity>
              </View>
            </View>
          )}

          {/* Timer Alert */}
          {timerSeconds > 0 && timerSeconds <= 10 && (
            <View style={styles.timerAlert}>
              <AlertCircle size={20} color={Colors.warning} strokeWidth={2} />
              <Text style={styles.timerAlertText}>
                Attention ! Plus que {timerSeconds} seconde{timerSeconds > 1 ? 's' : ''}
              </Text>
            </View>
          )}
        </View>

        {/* Step Navigation */}
        <View style={styles.navigationContainer}>
          <TouchableOpacity
            style={[styles.navButton, styles.navButtonSecondary, isFirstStep && styles.navButtonDisabled]}
            onPress={goToPreviousStep}
            disabled={isFirstStep}
          >
            <ArrowLeft size={20} color={isFirstStep ? Colors.gray[400] : Colors.accent} strokeWidth={2} />
            <Text style={[styles.navButtonText, styles.navButtonTextSecondary, isFirstStep && styles.navButtonTextDisabled]}>
              Précédent
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.navButton, styles.navButtonPrimary]}
            onPress={isLastStep ? () => router.push('/') : markStepComplete}
          >
            {isLastStep ? (
              <>
                <Check size={20} color={Colors.white} strokeWidth={2} />
                <Text style={styles.navButtonText}>Terminer</Text>
              </>
            ) : (
              <>
                <Text style={styles.navButtonText}>Étape suivante</Text>
                <Check size={20} color={Colors.white} strokeWidth={2} />
              </>
            )}
          </TouchableOpacity>
        </View>

        {/* Steps Overview */}
        <View style={styles.stepsOverview}>
          <Text style={styles.stepsOverviewTitle}>Aperçu des étapes</Text>
          {recipe?.steps.map((step, index) => (
            <TouchableOpacity
              key={step.id}
              style={[
                styles.stepOverviewItem,
                index === currentStep && styles.stepOverviewItemActive,
                completedSteps.has(index) && styles.stepOverviewItemCompleted,
              ]}
              onPress={() => setCurrentStep(index)}
            >
              <View style={[
                styles.stepOverviewNumber,
                index === currentStep && styles.stepOverviewNumberActive,
                completedSteps.has(index) && styles.stepOverviewNumberCompleted,
              ]}>
                {completedSteps.has(index) ? (
                  <Check size={14} color={Colors.white} strokeWidth={2} />
                ) : (
                  <Text style={[
                    styles.stepOverviewNumberText,
                    index === currentStep && styles.stepOverviewNumberTextActive,
                  ]}>
                    {index + 1}
                  </Text>
                )}
              </View>
              <Text style={[
                styles.stepOverviewText,
                index === currentStep && styles.stepOverviewTextActive,
                completedSteps.has(index) && styles.stepOverviewTextCompleted,
              ]} numberOfLines={2}>
                {step.instruction}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 20,
    backgroundColor: Colors.primary,
  },
  headerButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.white,
    marginBottom: 2,
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    fontWeight: '500',
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 20,
    backgroundColor: Colors.primary,
  },
  progressBar: {
    flex: 1,
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 3,
    marginRight: 12,
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.accent,
    borderRadius: 3,
  },
  progressText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.white,
    minWidth: 40,
    textAlign: 'right',
  },
  content: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  imageContainer: {
    position: 'relative',
    height: 200,
  },
  recipeImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  imageOverlay: {
    position: 'absolute',
    top: 16,
    right: 16,
  },
  ingredientsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 6,
  },
  ingredientsButtonText: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: '600',
  },
  ingredientsPanel: {
    backgroundColor: Colors.surface,
    margin: 20,
    padding: 20,
    borderRadius: 16,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  ingredientsPanelTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.primary,
    marginBottom: 16,
  },
  ingredientItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  ingredientBullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.accent,
    marginRight: 12,
  },
  ingredientText: {
    fontSize: 14,
    color: Colors.text,
    flex: 1,
  },
  ingredientAmount: {
    fontWeight: '700',
    color: Colors.accent,
  },
  stepContainer: {
    backgroundColor: Colors.surface,
    margin: 20,
    padding: 24,
    borderRadius: 20,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
  stepHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  stepNumber: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  stepNumberText: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.white,
  },
  stepInfo: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.primary,
    marginBottom: 4,
  },
  stepDuration: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  stepDurationText: {
    fontSize: 14,
    color: Colors.accent,
    fontWeight: '600',
  },
  stepInstruction: {
    fontSize: 16,
    color: Colors.text,
    lineHeight: 24,
    marginBottom: 24,
  },
  timerSection: {
    alignItems: 'center',
    backgroundColor: Colors.surfaceSecondary,
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
  },
  timerDisplay: {
    marginBottom: 20,
  },
  timerText: {
    fontSize: 48,
    fontWeight: '800',
    color: Colors.accent,
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
  },
  timerControls: {
    flexDirection: 'row',
    gap: 12,
  },
  timerButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.accent,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  timerButtonSecondary: {
    backgroundColor: Colors.surface,
    borderWidth: 2,
    borderColor: Colors.accent,
  },
  timerAlert: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.warning + '20',
    padding: 12,
    borderRadius: 12,
    gap: 8,
  },
  timerAlertText: {
    fontSize: 14,
    color: Colors.warning,
    fontWeight: '600',
    flex: 1,
  },
  navigationContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 32,
  },
  navButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 16,
    gap: 8,
  },
  navButtonPrimary: {
    backgroundColor: Colors.accent,
    shadowColor: Colors.accent,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  navButtonSecondary: {
    backgroundColor: Colors.surface,
    borderWidth: 2,
    borderColor: Colors.accent,
  },
  navButtonDisabled: {
    backgroundColor: Colors.gray[100],
    borderColor: Colors.gray[300],
  },
  navButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.white,
  },
  navButtonTextSecondary: {
    color: Colors.accent,
  },
  navButtonTextDisabled: {
    color: Colors.gray[400],
  },
  stepsOverview: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  stepsOverviewTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.primary,
    marginBottom: 16,
  },
  stepOverviewItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  stepOverviewItemActive: {
    backgroundColor: Colors.surfaceSecondary,
    borderWidth: 2,
    borderColor: Colors.accent,
  },
  stepOverviewItemCompleted: {
    backgroundColor: Colors.success + '10',
  },
  stepOverviewNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.gray[200],
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  stepOverviewNumberActive: {
    backgroundColor: Colors.accent,
  },
  stepOverviewNumberCompleted: {
    backgroundColor: Colors.success,
  },
  stepOverviewNumberText: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.gray[600],
  },
  stepOverviewNumberTextActive: {
    color: Colors.white,
  },
  stepOverviewText: {
    fontSize: 14,
    color: Colors.text,
    flex: 1,
    lineHeight: 20,
  },
  stepOverviewTextActive: {
    fontWeight: '600',
    color: Colors.primary,
  },
  stepOverviewTextCompleted: {
    color: Colors.success,
  },
});