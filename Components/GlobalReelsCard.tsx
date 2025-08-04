import { Colors } from "@/Color";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Dimensions,
  FlatList,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import Animated, {
  interpolate,
  SharedValue,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue
} from "react-native-reanimated";
import InputReplyCard from "./InputReplyCard";
import ReelsCards from "./ReelsCard";

import { supabase } from "@/supabase";
import { Ingredient, RecipeStep } from "@/types/types";

import { useAuth } from "@/context/authContext";
import CommentsCard from "./CommentsCard";

type RecipeForm = {
  id: number;
  userId: string;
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
};
/* 
type Comment = {
  description: string;
  user_info: {};
  recetteId: string;
};

type CommentReply = {
  description: string;
  user_info: {};
  recetteId: string;
  commentId: string;
}; */

const { width } = Dimensions.get("screen");
const _width = width * 0.9;
const _height = _width / 10;
const _imageWidth = width * 0.8;
const _spacing = 12;

const filters = [
  { id: 1, type: "Entrées" },
  { id: 2, type: "Plats principaux" },
  { id: 3, type: "Desserts" },
  { id: 4, type: "Boissons" },
  { id: 5, type: "Petit-déjeuner" },
  { id: 6, type: "Collations" },
  { id: 7, type: "Soupes" },
  { id: 8, type: "Salades" },
  { id: 9, type: "Pâtes" },
  { id: 10, type: "Viandes" },
  { id: 11, type: "Poissons" },
  { id: 12, type: "Végétarien" },
  { id: 13, type: "Vegan" },
  { id: 14, type: "Sans gluten" },
];

// ... imports inchangés
const GlobalReelsCard = () => {

  const { user } = useAuth();
  const [loading, isLoading] = useState(false);
  const [desc, setDesc] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [currentRecipeId, setCurrentRecipeId] = useState<any>(null);
  const [isReplying, setIsReplying] = useState<1 | 2>(1);
  const [comments, setComments] = useState<any>(null);
  const [commentReplies, setCommentReplies] = useState<any>(null);

  const scrollX = useSharedValue(0);
  const onScroll = useAnimatedScrollHandler((e) => {
    scrollX.value = e.contentOffset.x / (_imageWidth + _spacing);
  });
  const [recipe, setRecipe] = useState<RecipeForm[] | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null); // ✅ FILTRE ACTIF
  const [isCommentId, setIsCommentId] = useState<string | null>(null);




  const onSend = async () => {
    if (!desc || !currentRecipeId) return;
    const commentToSend = {
      description: desc,
      user_info: user || {},
      recetteId: currentRecipeId,
    };

    const { data, error } = await supabase.from("comments").insert(commentToSend).select().single();
    if (error) return console.error("Erreur:", error.message);
    setComments((prev: any) => [...prev, data]);
    setDesc("");
  };

  const onSendReply = async () => {
    if (!desc || !currentRecipeId || !isCommentId) return;
    const replyToSend = {
      description: desc,
      user_info: user || {},
      recetteId: currentRecipeId,
      commentId: isCommentId,
    };

    const { data, error } = await supabase.from("comment_reply").insert(replyToSend).select().single();
    if (error) return console.error("Erreur:", error.message);
    setCommentReplies((prev) => [...prev, data]);
    setDesc("");
  };

  useEffect(() => {
    isLoading(true);
    const getRecipe = async () => {
      const { data, error } = await supabase.from("recettes").select("*");
      if (error) console.error("Erreur récupération recettes :", error.message);
      setRecipe(data);
      isLoading(false);
    };
    const getComments = async () => {
      const { data, error } = await supabase.from("comments").select("*");
      if (error) console.error("Erreur récupération commentaires :", error.message);
      setComments(data);
    };

    getRecipe();
    getComments();
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  const BackdropPhoto = ({
    item,
    index,
    scrollX,
  }: {
    item: RecipeForm;
    index: number;
    scrollX: SharedValue<number>;
  }) => {
    const styleZ = useAnimatedStyle(() => {
      return {
        opacity: interpolate(scrollX.value, [index - 1, index, index + 1], [0, 1, 0]),
      };
    });

    return (
      <Animated.Image
        source={{ uri: item.image_uri }}
        style={[StyleSheet.absoluteFillObject, styleZ]}
        blurRadius={8}
      />
    );
  };

  if(recipe?.length === 0){
  return (
    <View>
      <Text>Aucune recette pour l'instant</Text>
    </View>
  )
  } 

  return (
    <View style={styles.container}>
      {/* Backdrop */}
      <View style={StyleSheet.absoluteFillObject}>
        {recipe?.map((item, index) => (
          <BackdropPhoto key={`${item.id}-${index}`} item={item} index={index} scrollX={scrollX} />
        ))}
      </View>

      {/* Filtres */}
      <ScrollView horizontal style={{ position: "absolute", top: 60, paddingHorizontal: 20 }}>
        {filters.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={[
              styles.filters,
              selectedCategory === item.type && {
                opacity: 1,
                backgroundColor: Colors.accent,
              },
            ]}
            onPress={() =>
              setSelectedCategory((prev) => (prev === item.type ? null : item.type))
            }
          >
            <Text
              style={{
                color: selectedCategory === item.type ? Colors.white : Colors.text,
              }}
            >
              {item.type}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Liste horizontale */}
      <Animated.FlatList
        data={
          selectedCategory
            ? recipe?.filter((r) => r.category === selectedCategory)
            : recipe
        }
        horizontal
        snapToInterval={_imageWidth + _spacing}
        decelerationRate={"fast"}
        style={{ flexGrow: 0, marginTop: 40 }}
        contentContainerStyle={{
          gap: _spacing,
          paddingHorizontal: (width - _imageWidth) / 2,
        }}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item, index }) => (
          <ReelsCards
            item={item}
            index={index}
            scrollX={scrollX}
            onVisible={() => {
              setModalVisible(true);
              setCurrentRecipeId(item.id);
            }}
          />
        )}
        onScroll={onScroll}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
      />

      {/* Modal Commentaire */}
      <Modal
        animationType="slide"
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
        presentationStyle="pageSheet"
      >
        <View style={[{ flex: 1, backgroundColor: Colors.background }]}>
          <InputReplyCard
            id={isReplying}
            onSend={onSend}
            onSendReply={onSendReply}
            viewChanger={() => setIsReplying(1)}
          />
          <View style={{ marginHorizontal: width * 0.06 }}>
            <FlatList
              data={comments?.filter(
                (item: any) => item.recetteId === currentRecipeId
              )}
              keyExtractor={(item) => item.id?.toString()}
              renderItem={({ item }) => (
                <CommentsCard
                  item={item}
                  inputView={() => {
                    setIsReplying(2);
                    setIsCommentId(item.id);
                  }}
                />
              )}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 220 }}
            />
          </View>
          <Pressable onPress={() => setModalVisible(false)}>
            <Text>Fermer</Text>
          </Pressable>
        </View>
      </Modal>
    </View>
  );
};


export default GlobalReelsCard;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  filters: {
    backgroundColor: Colors.background,
    margin: 10,
    padding: 10,
    borderRadius: 100,
    opacity: 0.5,
  },
  button: {
    alignItems: "center",
    position: "absolute",
    bottom: 130,
    right: 20,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  text: {
    color: Colors.white,
  },
  input: {
    backgroundColor: Colors.white,
    borderRadius: 30,
    width: _width,
    height: _height,
    paddingLeft: 20,
  },
  searchButton: {
    marginLeft: -50,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 26,
  },
  replyContainer: {
    paddingVertical: 20,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  replyBox: {
    width: _width,
    paddingHorizontal: 10,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },
  replyBoxTop: {
    backgroundColor: Colors.white,
    height: _height,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
  },
  replyBoxBottom: {
    backgroundColor: Colors.black,
    height: _width / 16,
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
    opacity: 0.6,
  },
  replyTextInput: {
    width: _width,
    paddingHorizontal: 10,
  },
  replyFooterText: {
    color: Colors.white,
    fontSize: 12,
  },
  reponseReplyView: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 10,
  },
  reply: {
    flexDirection: "row",
    gap: 10,
    flex: 1,
  },
  bottomContent: {
    position: "absolute",
    bottom: 15,
    left: 8,
    right: 35,
    marginHorizontal: 10,
  },
  description: {
    color: Colors.white,
    fontSize: 13,
    marginBottom: 4,
    textShadowColor: Colors.shadow,
    textShadowOffset: { width: 0, height: 3 },
    textShadowRadius: 2,
  },
  recipeCategorie: {
    backgroundColor: Colors.accent,
    borderRadius: 50,
    position: "absolute",
    top: 10,
    left: 10,
    paddingHorizontal: 4,
    textAlign: "center",
    marginHorizontal: 10,
  },
  recipeCategorieTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.white,
    padding: 2,
  },
  recipeInfo: {
    backgroundColor: "rgba(0,0,0,0.6)",
    borderRadius: 6,
    paddingHorizontal: 4,
    padding: 4,
  },
  recipeTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.white,
    marginBottom: 5,
  },
  recipeMetrics: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  difficultyBadge: {
    paddingHorizontal: 4,
    paddingVertical: 1,
    borderRadius: 6,
  },
  difficultyText: {
    fontSize: 12,
    fontWeight: "600",
    color: Colors.white,
  },
  durationText: {
    fontSize: 13,
    color: Colors.white,
    fontWeight: "500",
  },
  actionIconContainer: {
    padding: 4,
    alignItems: "center",
  },
});
