import { Colors } from "@/Color";
import GlobalReelsCard from "@/Components/GlobalReelsCard";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import React from "react";
import {
  Dimensions,
  Platform,
  StyleSheet,
  View
} from "react-native";

const { height: SCREEN_HEIGHT, width: SCREEN_WIDTH } = Dimensions.get("window");

interface VideoData {
  id: string;
  username: string;
  description: string;
  music: string;
  likes: number;
  comments: number;
  shares: number;
  avatar: string;
  video: string;
  isLiked: boolean;
}

const MOCK_DATA: VideoData[] = [
  {
    id: "1",
    username: "@marie_lifestyle",
    description:
      "Morning routine qui change la vie ✨ #morningroutine #lifestyle #motivation",
    music: "Son original - Marie Lifestyle",
    likes: 12400,
    comments: 532,
    shares: 89,
    avatar:
      "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400",
    video:
      "https://images.pexels.com/photos/3motions/pexels-photo-3motions.jpeg?auto=compress&cs=tinysrgb&w=400&h=600",
    isLiked: false,
  },
  {
    id: "2",
    username: "@chef_alex",
    description:
      "Recette rapide et délicieuse ! 🍝 Qui teste ce soir ? #cooking #pasta #recipe",
    music: "Cooking Vibes - Chef Alex",
    likes: 8900,
    comments: 245,
    shares: 156,
    avatar:
      "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400",
    video:
      "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400&h=600",
    isLiked: true,
  },
  {
    id: "3",
    username: "@fitness_tom",
    description:
      "Workout de 10 minutes pour commencer la journée 💪 #fitness #workout #health",
    music: "Pump It Up - Fitness Tom",
    likes: 15600,
    comments: 789,
    shares: 234,
    avatar:
      "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400",
    video:
      "https://images.pexels.com/photos/416978/pexels-photo-416978.jpeg?auto=compress&cs=tinysrgb&w=400&h=600",
    isLiked: false,
  },
  {
    id: "4",
    username: "@travel_sarah",
    description:
      "Les plus beaux couchers de soleil de Bali 🌅 #travel #bali #sunset #paradise",
    music: "Tropical Dreams - Travel Sarah",
    likes: 23100,
    comments: 1200,
    shares: 567,
    avatar:
      "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=400",
    video:
      "https://images.pexels.com/photos/1174732/pexels-photo-1174732.jpeg?auto=compress&cs=tinysrgb&w=400&h=600",
    isLiked: true,
  },
  {
    id: "5",
    username: "@diy_creative",
    description:
      "Transform ton espace avec cette astuce simple ! ✨ #diy #homedecor #creative",
    music: "Creative Flow - DIY Creative",
    likes: 6700,
    comments: 312,
    shares: 98,
    avatar:
      "https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg?auto=compress&cs=tinysrgb&w=400",
    video:
      "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=400&h=600",
    isLiked: false,
  },
];

const queryClient = new QueryClient();

export default function Reels (){
  return (
    <QueryClientProvider client={queryClient}>
      <View style={styles.container}>
        <GlobalReelsCard />
      </View>
    </QueryClientProvider>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  videoContainer: {
    height: SCREEN_HEIGHT,
    width: SCREEN_WIDTH,
    position: "relative",
  },
  videoTouchable: {
    flex: 1,
  },
  backgroundVideo: {
    flex: 1,
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  bottomGradient: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 250,
  },
  sideGradient: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    width: 120,
  },
  playButton: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: [{ translateX: -25 }, { translateY: -25 }],
    backgroundColor: Colors.overlay,
    borderRadius: 40,
    padding: 15,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  flyingHeart: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: [{ translateX: -40 }, { translateY: -40 }],
    pointerEvents: "none",
  },
  contentOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "space-between",
  },
  rightActions: {
    position: "absolute",
    right: 16,
    bottom: 140,
    alignItems: "center",
    gap: 24,
  },
  actionButton: {
    alignItems: "center",
    gap: 6,
  },
  actionIconContainer: {
    padding: 8,
  },
  avatarContainer: {
    position: "relative",
    alignItems: "center",
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 3,
    borderColor: Colors.accent,
  },
  followButton: {
    position: "absolute",
    bottom: -8,
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: Colors.white,
  },
  actionText: {
    color: Colors.white,
    fontSize: 13,
    fontWeight: "700",
    textAlign: "center",
    textShadowColor: Colors.shadow,
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  musicButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.overlay,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 12,
    borderWidth: 2,
    borderColor: Colors.accent,
  },
  bottomContent: {
    position: "absolute",
    bottom: Platform.OS === "ios" ? 120 : 100,
    left: 20,
    right: 120,
  },
  username: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    textShadowColor: Colors.shadow,
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  description: {
    color: Colors.white,
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 16,
    textShadowColor: Colors.shadow,
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  musicInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    alignSelf: "flex-start",
  },
  musicText: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: "600",
    maxWidth: 200,
  },
});
