import { Colors } from "@/Color";
import CameraScreen from "@/Components/cameraScreen";
import { UnitPicker } from "@/Components/unitPicker";
import { DIFFICULTY_LEVELS, RECIPE_CATEGORIES } from "@/constantes/Categorie";
import { useAuth } from "@/context/authContext";
import { Ingredient, RecipeStep } from "@/types/types";
import { ArrowLeft, Camera, Plus, X } from "lucide-react-native";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";

import { supabase } from "@/supabase";
import { useRouter } from "expo-router";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

interface RecipeForm {
  user_id:string;
  title: string;
  description: string;
  image_uri: string;
  prep_time: number;
  cook_time: number;
  servings: number;
  difficulty: "easy" | "medium" | "hard";
  category: string;
  ingredients: Ingredient[];
  steps: RecipeStep[];
}

const formulaire = () => {
  const [saving, setSaving] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const {user} = useAuth()
  const route = useRouter()
  const [showCamera, setShowCamera] = useState(false);
  const [imageUri, setImageUri] = useState<any>(null);

  // Mettre à jour le formulaire de recette
  // avec les valeurs par défaut
  const [form, setForm] = useState<RecipeForm>({
    user_id:user?.id,
    title: "",
    description: "",
    image_uri: "",
    prep_time: 0,
    cook_time: 0,
    servings: 4,
    difficulty: "easy",
    category: "",
    ingredients: [],
    steps: [],
  });

  const MOCKID = user?.id ? user?.id : "Invité";
  
  

  //Gestion des differentes informations à presenter
  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  // Ajouter un nouvel ingrédient au formulaire
  // avec un ID généré aléatoirement
  const addIngredient = () => {
    const newIngredient: Ingredient = {
      id: Math.random().toString(),
      name: "",
      amount: "",
      unit: "g",
    };
    setForm((before) => ({
      ...before,
      ingredients: [...before.ingredients, newIngredient],
    }));
  };

  // Mettre à jour un ingrédient spécifique
  // en fonction de son ID et du champ à mettre à jour
  const updateIngredient = (
    id: string,
    field: keyof Ingredient,
    value: string
  ) => {
    setForm((before) => ({
      ...before,
      ingredients: before.ingredients.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    }));
  };

  // Supprimer un ingrédient spécifique
  // en fonction de son ID
  const removeIngredient = (id: string) => {
    setForm((before) => ({
      ...before,
      ingredients: before.ingredients.filter((item) => item.id !== id),
    }));
  };

  // Ajouter une nouvelle étape de recette
  // avec un ID généré aléatoirement et un numéro d'étape
  const addStep = () => {
    const newStep: RecipeStep = {
      id: Math.random().toString(),
      step_number: form.steps.length + 1,
      instruction: "",
      timer_minutes: undefined,
    };
    setForm((before) => ({
      ...before,
      steps: [...before.steps, newStep],
    }));
  };

  const updateStep = (id: string, field: keyof RecipeStep, value: any) => {
    setForm((prev) => ({
      ...prev,
      steps: prev.steps.map((step) =>
        step.id === id ? { ...step, [field]: value } : step
      ),
    }));
  };

  const removeStep = (id: string) => {
    setForm((prev) => ({
      ...prev,
      steps: prev.steps
        .filter((step) => step.id !== id)
        .map((step, index) => ({
          ...step,
          step_number: index + 1,
        })),
    }));
  };

  

  const onLaunchCamera = () => setShowCamera(true);
  if (showCamera) {
  return <CameraScreen onClose={() => setShowCamera(false)} onPhotoTaken={(uri:string)=> setImageUri(uri)}/>;
  }

  const fileName = imageUri?.split("/").pop();

  const addRecipeDB = async (data : RecipeForm) => {

    const formData = new FormData();
    formData.append('file', {
      uri: imageUri,
      type: `image/${fileName?.split('.').pop()}`,
      name: fileName
    })

    //ajouter l'image dans le bucket 
    const {data:imageData, error : bucketError} = await supabase.storage.from('images').upload(fileName, formData, {
      upsert:false,
      cacheControl:'3600000000'
    })
    if(bucketError) console.error("L'import de l'image à echouée", bucketError.message)
    
    //avoir le path url
    const { data: signedUrlData, error: signedUrlError } = await supabase.storage
    .from('images')
    .createSignedUrl(imageData?.path, 63072000);

    if (signedUrlError) {
      console.error("Erreur lors de la génération de la signed URL", signedUrlError.message);
      return;
    }

    //modifier le uri de l'image dans le form
    data.image_uri = signedUrlData.signedUrl
    //upload le form
    const {error} = await supabase.from("recettes").insert(data)
    if(error) console.error("Erreur lors de l'enregistrement de la recette", error.message);
    Alert.alert("Recette enregistrée")
    route.replace(`/foodScreen?recipe=${data}`)

  }
  
  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <View style={styles.stepContent}>
            <Text style={styles.stepTitle}>Informations de base</Text>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Titre de la recette *</Text>
              <TextInput
                style={styles.input}
                placeholder="Ex: Risotto aux champignons"
                value={form.title}
                onChangeText={(text) =>
                  setForm((prev) => ({ ...prev, title: text }))
                }
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Description</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Décrivez votre recette..."
                value={form.description}
                onChangeText={(text) =>
                  setForm((prev) => ({ ...prev, description: text }))
                }
                multiline
                numberOfLines={3}
              />
            </View>

            <TouchableOpacity
                style={[styles.photoButton, imageUri && { borderColor: Colors.success, backgroundColor: Colors.successLight }]}
                onPress={() => onLaunchCamera()}
              >
                <Camera size={24} color={imageUri ? Colors.white : Colors.primary} />
                <Text style={[
                  styles.photoButtonText,
                  imageUri && { color: Colors.white, fontWeight: "600" }
                ]}>
                  {imageUri ? "Photo ajoutée !" : "Ajouter une photo"}
                </Text>
              </TouchableOpacity>


            <View style={styles.inputGroup}>
              <Text style={styles.label}>Catégorie</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <View style={styles.chipContainer}>
                  {RECIPE_CATEGORIES.map((category) => (
                    <TouchableOpacity
                      key={category}
                      style={[
                        styles.chip,
                        form.category === category && styles.chipActive,
                      ]}
                      onPress={() => setForm((prev) => ({ ...prev, category }))}
                    >
                      <Text
                        style={[
                          styles.chipText,
                          form.category === category && styles.chipTextActive,
                        ]}
                      >
                        {category}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
                
              </ScrollView>
            </View>
            
          </View>
        );

      case 2:
        return (
          <View style={styles.stepContent}>
            <Text style={styles.stepTitle}>Détails de préparation</Text>

            <View style={styles.row}>
              <View style={[styles.inputGroup, styles.flex]}>
                <Text style={styles.label}>Temps de préparation (min)</Text>
                <TextInput
                  style={styles.input}
                  placeholder="15"
                  value={form.prep_time.toString()}
                  onChangeText={(text) =>
                    setForm((prev) => ({
                      ...prev,
                      prep_time: parseInt(text) || 0,
                    }))
                  }
                  keyboardType="numeric"
                />
              </View>

              <View style={[styles.inputGroup, styles.flex]}>
                <Text style={styles.label}>Temps de cuisson (min)</Text>
                <TextInput
                  style={styles.input}
                  placeholder="30"
                  value={form.cook_time.toString()}
                  onChangeText={(text) =>
                    setForm((prev) => ({
                      ...prev,
                      cook_time: parseInt(text) || 0,
                    }))
                  }
                  keyboardType="numeric"
                />
              </View>
            </View>

            <View style={styles.row}>
              <View style={[styles.inputGroup, styles.flex]}>
                <Text style={styles.label}>Nombre de portions</Text>
                <TextInput
                  style={styles.input}
                  placeholder="4"
                  value={form.servings.toString()}
                  onChangeText={(text) =>
                    setForm((prev) => ({
                      ...prev,
                      servings: parseInt(text) || 1,
                    }))
                  }
                  keyboardType="numeric"
                />
              </View>

              <View style={[styles.inputGroup, styles.flex]}>
                <Text style={styles.label}>Difficulté</Text>
                <View style={styles.difficultyContainer}>
                  {DIFFICULTY_LEVELS.map((level) => (
                    <TouchableOpacity
                      key={level.value}
                      style={[
                        styles.difficultyChip,
                        form.difficulty === level.value &&
                          styles.difficultyChipActive,
                        { borderColor: level.color },
                      ]}
                      onPress={() =>
                        setForm((prev) => ({
                          ...prev,
                          difficulty: level.value as any,
                        }))
                      }
                    >
                      <Text
                        style={[
                          styles.difficultyText,
                          form.difficulty === level.value && {
                            color: level.color,
                          },
                        ]}
                      >
                        {level.label}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            </View>
          </View>
        );

      case 3:
        return (
          <View style={styles.stepContent}>
            <View style={styles.sectionHeader}>
              <Text style={styles.stepTitle}>Ingrédients</Text>
              <TouchableOpacity
                style={styles.addButton}
                onPress={addIngredient}
              >
                <Plus size={20} color={Colors.white} />
              </TouchableOpacity>
            </View>

            <ScrollView>
              {form.ingredients.map((ingredient, index) => (
                <View key={ingredient.id} style={styles.ingredientRow}>
                  <View style={styles.ingredientInputs}>
                    <TextInput
                      style={[styles.input, styles.ingredientName]}
                      placeholder="Nom de l'ingrédient"
                      value={ingredient.name}
                      onChangeText={(text) =>
                        updateIngredient(ingredient.id, "name", text)
                      }
                    />
                    <TextInput
                      style={[styles.input, styles.ingredientAmount]}
                      placeholder="Qté"
                      value={ingredient.amount}
                      onChangeText={(text) =>
                        updateIngredient(ingredient.id, "amount", text)
                      }
                      keyboardType="numeric"
                    />
                    <UnitPicker
                      selectedUnit={ingredient.unit}
                      onUnitSelect={(unit) => updateIngredient(ingredient.id, 'unit', unit)}
                      style={styles.unitPickerStyle}
                    />
                  </View>
                  <TouchableOpacity
                    style={styles.removeButton}
                    onPress={() => removeIngredient(ingredient.id)}
                  >
                    <X size={16} color={Colors.error} />
                  </TouchableOpacity>
                </View>
              ))}
            </ScrollView>
          </View>
        );

      case 4:
        return (
          <View style={styles.stepContent}>
            <View style={styles.sectionHeader}>
              <Text style={styles.stepTitle}>Étapes de préparation</Text>
              <TouchableOpacity style={styles.addButton} onPress={addStep}>
                <Plus size={20} color={Colors.white} />
              </TouchableOpacity>
            </View>

            <ScrollView>
              {form.steps.map((step, index) => (
                <View key={step.id} style={styles.stepRow}>
                  <View style={styles.stepNumber}>
                    <Text style={styles.stepNumberText}>
                      {step.step_number}
                    </Text>
                  </View>

                  <View style={styles.stepInputs}>
                    <TextInput
                      style={[styles.input, styles.textArea]}
                      placeholder="Décrivez cette étape..."
                      value={step.instruction}
                      onChangeText={(text) =>
                        updateStep(step.id, "instruction", text)
                      }
                      multiline
                      numberOfLines={2}
                    />

                    <View style={styles.row}>
                      <View style={styles.timerInput}>
                        <Text style={styles.timerLabel}>Minuteur (min)</Text>
                        <TextInput
                          style={styles.timerField}
                          placeholder="0"
                          value={step.timer_minutes?.toString() || ""}
                          onChangeText={(text) =>
                            updateStep(
                              step.id,
                              "timer_minutes",
                              text ? parseInt(text) : undefined
                            )
                          }
                          keyboardType="numeric"
                        />
                      </View>
                    </View>
                  </View>

                  <TouchableOpacity
                    style={styles.removeButton}
                    onPress={() => removeStep(step.id)}
                  >
                    <X size={16} color={Colors.error} />
                  </TouchableOpacity>
                </View>
              ))}
            </ScrollView>
          </View>
        );

      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        {currentStep > 1 && (
          <TouchableOpacity style={styles.backButton} onPress={handlePrevious}>
            <ArrowLeft size={24} color={Colors.primary} />
          </TouchableOpacity>
        )}

        <View style={styles.headerCenter}>
          <Text style={styles.title}>Nouvelle recette</Text>
          <Text style={styles.subtitle}>Étape {currentStep}/4</Text>
        </View>

        <View style={styles.headerRight} />
      </View>

      <View style={styles.stepTabs}>
        {[1, 2, 3, 4].map((step) => (
          <View key={step} style={[styles.stepTab, currentStep === step && styles.stepTabActive]} />
        ))}
      </View>

      {/* <View style={styles.progressBar}>
        <View
          style={[styles.progress, { width: `${(currentStep / 4) * 100}%` }]}
        />
      </View> */}

      <ScrollView style={styles.content}>{renderStepContent()}</ScrollView>

      <View style={styles.footer}>
        {currentStep < 4 ? (
          <TouchableOpacity
            style={[styles.nextButton, !form.title && styles.buttonDisabled]}
            onPress={handleNext}
            disabled={!form.title}
          >
            <Text style={styles.nextButtonText}>Suivant</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={[styles.saveButton, saving && styles.buttonDisabled]}
            disabled={saving}
            onPress={ ()=> addRecipeDB(form)}
          >
            <Text style={styles.saveButtonText}>
              {saving ? "Sauvegarde..." : "Publier la recette"}
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
};

export default formulaire;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  backButton: {
    padding: 8,
  },
  headerCenter: {
    flex: 1,
    alignItems: "center",
  },
  headerRight: {
    width: 40,
  },
  title: {
    fontSize: 20,
    fontWeight: "600",
    color: Colors.black,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.gray[500],
    marginTop: 2,
  },
  progressBar: {
    height: 4,
    backgroundColor: Colors.gray[200],
    marginHorizontal: 20,
    borderRadius: 2,
  },
  progress: {
    height: "100%",
    backgroundColor: Colors.accent,
    borderRadius: 2,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  stepContent: {
    paddingVertical: 20,
  },
  stepTitle: {
    fontSize: 24,
    fontWeight: "600",
    color: Colors.black,
    marginBottom: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: "500",
    color: Colors.black,
    marginBottom: 8,
  },
  input: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: Colors.black,
    borderWidth: 1,
    borderColor: Colors.gray[200],
  },
  textArea: {
    minHeight: 80,
    textAlignVertical: "top",
  },
  row: {
    flexDirection: "row",
    gap: 12,
  },
  flex: {
    flex: 1,
  },
  chipContainer: {
    flexDirection: "row",
    paddingHorizontal: 4,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: Colors.gray[100],
    marginRight: 8,
  },
  chipActive: {
    backgroundColor: Colors.primary,
  },
  chipText: {
    fontSize: 14,
    color: Colors.gray[700],
  },
  chipTextActive: {
    color: Colors.white,
  },
  difficultyContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  difficultyChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    backgroundColor: Colors.white,
  },
  difficultyChipActive: {
    backgroundColor: Colors.background,
  },
  difficultyText: {
    fontSize: 12,
    color: Colors.gray[600],
  },
  aiButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.accent,
    borderRadius: 12,
    paddingVertical: 12,
    marginTop: 12,
  },
  aiButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.white,
    marginLeft: 8,
  },
  photoButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.white,
    borderRadius: 12,
    paddingVertical: 16,
    borderWidth: 2,
    borderColor: Colors.primary,
    borderStyle: "dashed",
    marginBottom: 20
  },
  photoButtonText: {
    fontSize: 16,
    color: Colors.primary,
    marginLeft: 8,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  addButton: {
    backgroundColor: Colors.primary,
    borderRadius: 20,
    padding: 8,
  },
  ingredientRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  ingredientInputs: {
    flex: 1,
    flexDirection: "row",
    gap: 8,
  },
  ingredientName: {
    flex: 2,
  },
  ingredientAmount: {
    flex: 1,
  },
  unitSelector: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: Colors.gray[200],
    justifyContent: "center",
  },
  unitText: {
    fontSize: 14,
    color: Colors.gray[600],
  },
  removeButton: {
    padding: 8,
    marginLeft: 8,
  },
  suggestionButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.white,
    borderRadius: 12,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: Colors.primary,
    marginTop: 12,
  },
  suggestionButtonText: {
    fontSize: 14,
    color: Colors.primary,
    marginLeft: 8,
  },
  unitPickerStyle: {
    flex: 1,
  },
  stepRow: {
    flexDirection: "row",
    marginBottom: 16,
  },
  stepNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.primary,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
    marginTop: 8,
  },
  stepNumberText: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.white,
  },
  stepInputs: {
    flex: 1,
  },
  timerInput: {
    flex: 1,
  },
  timerLabel: {
    fontSize: 12,
    color: Colors.gray[500],
    marginBottom: 4,
  },
  timerField: {
    backgroundColor: Colors.white,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 14,
    color: Colors.black,
    borderWidth: 1,
    borderColor: Colors.gray[200],
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: Colors.gray[200],
  },
  nextButton: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
  },
  nextButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.white,
  },
  saveButton: {
    backgroundColor: Colors.success,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.white,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  message: {
    textAlign: 'center',
    paddingBottom: 10,
  },
  camera: {
    flex: 1,
  },
  buttonContainer: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: 'transparent',
    margin: 64,
  },
  button: {
    flex: 1,
    alignSelf: 'flex-end',
    alignItems: 'center',
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
    stepTabs: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 10,
    marginBottom: 10,
    gap: 8,
  },
  stepTab: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: Colors.gray[300],
  },
  stepTabActive: {
    backgroundColor: Colors.accent,
  },
});
