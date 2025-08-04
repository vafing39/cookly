import { Colors } from "@/Color";
import { useAuth } from "@/context/authContext";
import { supabase } from "@/supabase";
import { Ingredient, RecipeStep } from "@/types/types";
import { router } from "expo-router";
import { Heart, MessageCircle, Share } from "lucide-react-native";
import React, { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Dimensions,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, {
  interpolate,
  runOnJS,
  SharedValue,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated";

type RecipeForm = {
  id: number;
  user_id: string;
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

const getDifficultyColor = (difficulty: string): string => {
  switch (difficulty) {
    case "easy":
      return Colors.success;
    case "medium":
      return Colors.warning;
    case "hard":
      return Colors.error;
    default:
      return Colors.gray[400];
  }
};

const getDifficultyLabel = (difficulty: string): string => {
  switch (difficulty) {
    case "easy":
      return "Facile";
    case "medium":
      return "Moyen";
    case "hard":
      return "Difficile";
    default:
      return "";
  }
};

const { width } = Dimensions.get("screen");
const _imageWidth = width * 0.8;
const _imageHeight = _imageWidth * 1.76;

const ReelsCards = ({
  item,
  index,
  scrollX,
  onVisible,
}: {
  item: RecipeForm;
  index: number;
  scrollX: SharedValue<number>;
  onVisible: any;
}) => {
  
  if (!item) {
  console.error("Aucune donnée reçue pour item dans ReelsCards");
  return null;
  }

  const likeScale = useSharedValue(1);
  const [allLikes, setAllLikes] = useState<any>(null);
  const stylez = useAnimatedStyle(() => {
    return {
      transform: [
        {
          scale: interpolate(
            scrollX.value,
            [index - 1, index, index + 1],
            [1.8, 1, 1.8]
          ),
        },
        {
          rotate: `${interpolate(
            scrollX.value,
            [index - 1, index, index + 1],
            [15, 1, -15]
          )}deg`,
        },
      ],
    };
  });
  const [liked, setLiked] = useState<any>(false);
  const heartOpacity = useSharedValue(0);
  const heartScale = useSharedValue(0.5);
  const [comments, setComments] = useState<any>(null);
  const [loadingLikes, setLoadingLikes] = useState(false);
  const [loadingComments, setLoadingComments] = useState(false);

  const {user} = useAuth()

  {/** Inserer le like de l'utilisateur dans la BD */}
 const pushLike = async (userId: string, recipeId: string) => {
  if (!userId || !recipeId) {
    console.error("userId ou recipeId est vide");
    return;
  }

  const { data, error } = await supabase
    .from("likes")
    .insert({ userId, recipeId })
    .select()
    .single(); // <- garantit un retour

  if (error) {
    console.error("Erreur ajout like :", error.message);
  } else {
    setAllLikes((prev:any) => [...(prev || []), data]);
  }
};

  {/** Retirer le like de l'utilisateur dans la BD */}
  const removeLike = async (userId: string, recipeId: string) => {
  const { data, error } = await supabase
    .from("likes")
    .delete()
    .match({ userId, recipeId });
  if (error) {
    console.error("Erreur suppression like :", error.message);
  } else {
    setAllLikes((prev:any) => prev?.filter(
      (like: any) => !(like.userId === userId && like.recipeId === recipeId)
    ));
  }
};
  {/** Gestion des actions du like */}
const handleLike = useCallback(() => {
  if (!user?.id) return;

  likeScale.value = withSequence(
    withSpring(1.2, { damping: 5, stiffness: 150 }),
    withSpring(1)
  );

  const hasAlreadyLiked = allLikes?.some(
    (like: any) =>
      like.recipeId === item.id && like.userId === user?.id
  );

  if (!hasAlreadyLiked) {
    pushLike(user?.id, item.id.toString());
  } else {
    removeLike(user?.id, item.id.toString());
  }

  if (!liked) {
    heartOpacity.value = withTiming(1, { duration: 150 });
    heartScale.value = withSequence(
      withSpring(1.1),
      withTiming(0.5, { duration: 600 }, () => {
        heartOpacity.value = withTiming(0);
      })
    );
  }

  runOnJS(setLiked)((prev: any) => !prev);
}, [liked, user?.id, allLikes]);


  {/** -----------------Animated styles -----------------------------*/}
  const likeAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: likeScale.value }],
  }));

  const heartAnimatedStyle = useAnimatedStyle(() => ({
    opacity: heartOpacity.value,
    transform: [{ scale: heartScale.value }],
  }));

  {/** ------------------UseEffect ----------------------------------*/}
 useEffect(() => {
  const fetchData = async () => {
    setLoadingComments(true);
    setLoadingLikes(true);

    const { data: commentsData, error: commentsError } = await supabase
      .from("comments")
      .select("*");

    if (commentsError) {
      console.error("Erreur chargement commentaires :", commentsError.message);
    } else {
      setComments(commentsData);
    }

    const { data: likesData, error: likesError } = await supabase
      .from("likes")
      .select("*");

    if (likesError) {
      console.error("Erreur chargement likes :", likesError.message);
    } else {
      setAllLikes(likesData);

      const hasLiked = likesData.some(
        (like: any) => like.recipeId === item.id && like.userId === user?.id
      );
      setLiked(hasLiked);
    }

    setLoadingComments(false);
    setLoadingLikes(false);
  };

  fetchData();
}, []);


  {/** ---------------------Chargmenet de la page  -------------------*/}
  if (loadingComments) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (loadingLikes) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <Pressable onPress={() => router.push(`/foodScreen?id=${item?.id}`)}>
      <View
        style={{
          width: _imageWidth,
          height: _imageHeight,
          overflow: "hidden",
          borderRadius: 16,
        }}
      >
        <Animated.Image
          source={{ uri: item.image_uri }}
          style={[{ flex: 1 }, stylez]}
        />
        <View style={styles.recipeCategorie}>
          <Text style={styles.recipeCategorieTitle}>{item.category}</Text>
        </View>
        <View style={styles.button}>
          <View
            style={{
              flexDirection: "col",
              gap: 5,
              justifyContent: "space-evenly",
            }}
          >
            <TouchableOpacity
              onPress={handleLike}
              style={styles.actionIconContainer}
            >
              <Animated.View style={likeAnimatedStyle}>
                <Heart
                  size={30}
                  color={liked ? Colors.accent : Colors.white}
                  fill={liked ? Colors.accent : "transparent"}
                  strokeWidth={2}
                />
              </Animated.View>

              <Animated.View
                style={[
                  {
                    position: "absolute",
                    top: -200,
                    left: -150,
                  },
                  heartAnimatedStyle,
                ]}
              >
                <Heart
                  size={100}
                  color={Colors.accent}
                  fill={Colors.accent}
                  strokeWidth={2}
                />
              </Animated.View>

              <Text style={styles.text}>
                {
                  allLikes?.filter((val: any) => val?.recipeId === item.id)
                    .length
                }
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={onVisible}
              style={styles.actionIconContainer}
            >
              <MessageCircle size={30} color={Colors.white} strokeWidth={2} />
              <Text style={styles.text}>
                {
                  comments?.filter((val: any) => val.recetteId === item.id)
                    ?.length
                }
              </Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionIconContainer}>
              <Share size={30} color={Colors.white} strokeWidth={2} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
      <View style={styles.bottomContent}>
        <Text style={styles.description} numberOfLines={2}>
          {item.description}
        </Text>

        {/* Recipe Info */}

        <View style={styles.recipeInfo}>
          <Text style={styles.recipeTitle} numberOfLines={1}>
            {item.title}
          </Text>
          <View style={styles.recipeMetrics}>
            <View
              style={[
                styles.difficultyBadge,
                { backgroundColor: getDifficultyColor(item.difficulty) },
              ]}
            >
              <Text style={styles.difficultyText}>
                {getDifficultyLabel(item.difficulty)}
              </Text>
            </View>
            <Text style={styles.durationText}>⏱️ {item.cook_time} min</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
};

export default ReelsCards;

const styles = StyleSheet.create({
  button: {
    alignItems: "center",
    position: "absolute",
    bottom: 130,
    right: 20,
  },

  text: {
    color: Colors.white,
  },

  replyContainer: {
    paddingVertical: 20,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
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
