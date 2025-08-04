import { Colors } from "@/Color";
import { Recipe } from "@/types/types";
import { Clock, Heart, Users } from "lucide-react-native";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface RecipeCardProps {
  recipe: Recipe;
  onPress: () => void;
  onLike: () => void;
}

function getDifficultyColor(difficulty: string): string {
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
}

function getDifficultyLabel(difficulty: string): string {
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
}

export default function RecipeCard({
  recipe,
  onPress,
  onLike,
}: RecipeCardProps) {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <Image source={{ uri: recipe.image_uri }} style={styles.image} />

      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title} numberOfLines={2}>
            {recipe.title}
          </Text>
          <TouchableOpacity onPress={onLike} style={styles.likeButton}>
            <Heart
              size={20}
              color={recipe.is_liked ? Colors.error : Colors.gray[400]}
              fill={recipe.is_liked ? Colors.error : "transparent"}
            />
          </TouchableOpacity>
        </View>

      {/*   <Text style={styles.description} numberOfLines={2}>
          {recipe.description}
        </Text> */}

        <View style={styles.details}>
          <View style={styles.detailItem}>
            <Clock size={14} color={Colors.gray[500]} />
            <Text style={styles.detailText}>
              {recipe.prep_time + recipe.cook_time}min
            </Text>
          </View>

          <View style={styles.detailItem}>
            <Users size={14} color={Colors.gray[500]} />
            <Text style={styles.detailText}>{recipe.servings}</Text>
          </View>

          {/* <View style={styles.detailItem}>
            <Star size={14} color={Colors.warning} />
            <Text style={styles.detailText}>{recipe.rating.toFixed(1)}</Text>
          </View> */}
        </View>

        <View style={[styles.footer, {position:'relative'}]}>
          {/* <View style={styles.userInfo}>
            <Image
              source={{ uri: recipe.user?.avatar_url }}
              style={styles.avatar}
            />
            <Text style={styles.username}>@Vafing</Text>
          </View> */}

          <View
            style={[
              styles.difficultyBadge,
              { backgroundColor: getDifficultyColor(recipe.difficulty) }, {position:'absolute', left:70, bottom:150, opacity:0.85}
            ]}
          >
            <Text style={styles.difficultyText}>
              {getDifficultyLabel(recipe.difficulty)}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  image: {
    width: "100%",
    height: "50%",
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  content: {
    padding: 16,
    borderColor:Colors.primary,
    borderWidth:0.2,
    borderBottomLeftRadius:16,
    borderBottomRightRadius:16
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 8,
  },
  title: {
    fontSize: 12,
    fontWeight: "600",
    color: Colors.black,
    flex: 1,
    marginRight: 12,
  },
  likeButton: {
    padding: 2,
  },
  description: {
    fontSize: 11,
    color: Colors.gray[600],
    lineHeight: 12,
    marginBottom: 12,
  },
  details: {
    flexDirection: "row",
    marginBottom: 12,
  },
  detailItem: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 16,
  },
  detailText: {
    fontSize: 12,
    color: Colors.gray[500],
    marginLeft: 4,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap:3
  },
  userInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 20,
    height: 20,
    borderRadius: 12,
    marginRight: 8,
  },
  username: {
    fontSize: 10,
    color: Colors.gray[600],
  },
  difficultyBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  difficultyText: {
    fontSize: 10,
    fontWeight: "600",
    color: Colors.white,
  },
});
