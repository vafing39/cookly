import { Colors } from "@/Color";
import React, { useEffect } from "react";
import {
  Dimensions,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, {
  interpolate,
  SharedValue,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated";

import { useAuth } from "@/context/authContext";
import { Ingredient, RecipeStep } from "@/types/types";
import { useRouter } from "expo-router";
import { Clock, Users } from "lucide-react-native";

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

const { width } = Dimensions.get("screen");
const _imageWidth = width * 0.67;
const _imageHeight = _imageWidth * 1.4;
const _spacing = 12;

const Favoris = () => {
  const router = useRouter();
  const scrollX = useSharedValue(0);

  const { user, getMesRecettes, mesRecettes } = useAuth();
  
  useEffect(() => {
    getMesRecettes(user?.id);
  }, []);

  const onScroll = useAnimatedScrollHandler((e) => {
    scrollX.value = e.contentOffset.x / (_imageWidth + _spacing);
  });

  const Photo = ({
    item,
    index,
    scrollX,
  }: {
    item: RecipeForm;
    index: number;
    scrollX: SharedValue<number>;
  }) => {
    const stylez = useAnimatedStyle(() => {
      return {
        transform: [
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
          <View style={[styles.recipeContent, { width: _imageWidth }]}>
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
            </View>
          </View>
          {/** Aller à la page de la recette */}
        </View>
      </Pressable>
    );
  };

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <TouchableOpacity
        style={{ position: "absolute", top: -30, right: 20 }}
        onPress={() => router.push(`/listeRecettes?id=${mesRecettes}`)}
      >
        <Text style={styles.subtitle}>Tout voir</Text>
      </TouchableOpacity>
      { mesRecettes?.length === 0 ? <Animated.FlatList
        data={mesRecettes}
        horizontal
        snapToInterval={_imageWidth + _spacing}
        decelerationRate={"fast"}
        style={{ flexGrow: 0 }}
        contentContainerStyle={{
          gap: _spacing,
          paddingHorizontal: (width - _imageWidth) / 2,
        }}
        keyExtractor={(item, index) => `${item.id}-${index}`}
        renderItem={({ item, index }) => (
          <Photo item={item} index={index} scrollX={scrollX} />
        )}
        onScroll={onScroll}
        scrollEventThrottle={1000 / 60}
        showsHorizontalScrollIndicator={false}
      /> : null}
      
    </View>
  );
};

export default Favoris;

const styles = StyleSheet.create({
  filters: {
    backgroundColor: Colors.background,
    margin: 10,
    padding: 10,
    borderRadius: 100,
    opacity: 0.5,
  },
  button: {
    position: "absolute",
    bottom: 40, // 20px du bas
    right: 10, // 20px de la droite (largeur du bouton = écran - 40px)
    padding: 15,
    alignItems: "center",
  },
  subtitle: {
    fontSize: 12,
    color: Colors.gray[600],
    fontWeight: "500",
    textDecorationLine: "underline",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  text: {
    color: Colors.white,
  },
  recipeContent: {
    backgroundColor: Colors.white,
    marginBottom: 10,
    justifyContent: "center",
    alignItems: "center",
    padding: 10,
  },
  recipeTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.primary,
    marginBottom: 4,
  },
  chefName: {
    fontSize: 14,
    color: Colors.secondary,
  },
  recipeStats: {
    flexDirection: "row",
    gap: 16,
  },
  statItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  statText: {
    fontSize: 12,
    color: Colors.primaryDark,
    fontWeight: "500",
  },
});
