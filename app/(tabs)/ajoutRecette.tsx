import { Colors } from "@/Color";
import Favoris from "@/Components/favoris";
import { useAuth } from "@/context/authContext";
import { useRouter } from "expo-router";
import {
  CircleChevronRight,
  CookingPot,
  Image as ImageIcon,
  Mic,
  Palette,
} from "lucide-react-native";
import React, { useCallback } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const CREATE_OPTIONS = [
  {
    id: "1",
    title: "Recette",
    subtitle: "Enregistrer une nouvelle recette",
    icon: CookingPot,
    color: Colors.accent,
    backgroundColor: Colors.accentLight + "20",
    route: "recette/formulaire",
  },
  {
    id: "2",
    title: "Suggestion",
    subtitle: "Decouvrir des plats d'autres personnes grace aux ingredients",
    icon: ImageIcon,
    color: Colors.secondary,
    backgroundColor: Colors.secondaryLight + "20",
    route: "recette/formulaire",
  },
  {
    id: "3",
    title: "Suggestion (AI)",
    subtitle:
      "Decouvrir de nouveaux plats grace aux ingredients générés par l'IA",
    icon: Mic,
    color: Colors.tertiary,
    backgroundColor: Colors.tertiary + "20",
    route: "recette/formulaire",
  },
];

const CREATIVE_TIPS = [
  {
    emoji: "💡",
    text: "Creer une recette",
    color: Colors.warning,
    route: "/formulaire'",
  },
  {
    emoji: "🎨",
    text: "Decouvrir d'autres plats à partir de vos ingredients",
    color: Colors.secondary,
    route: "/formulaire'",
  },
  {
    emoji: "⚡",
    text: "Créer une recette grace à l'intelligence artificielle",
    color: Colors.tertiary,
    route: "/formulaire'",
  },
];

export default function AjoutRecette() {
  const router = useRouter();
  const { user, getMesRecettes, mesRecettes } = useAuth();

  useCallback(() => {
    getMesRecettes(user?.id);
  }, [mesRecettes?.length]);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.header]}>
          <Text style={styles.title}>Mes recettes</Text>
          <Text style={styles.subtitle}>
            {mesRecettes?.length} recettes sauvegardées
          </Text>
        </View>
        <Favoris />

        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.title}>Créer</Text>
            <Palette size={32} color={Colors.accent} strokeWidth={2.5} />
          </View>
          <Text style={styles.subtitle}>Exprimez votre créativité</Text>
        </View>
        {/* Main Create Options */}

        <View style={styles.section}>
          <View style={styles.tipsContainer}>
            {CREATIVE_TIPS.map((tip, index) => (
              <TouchableOpacity
                onPress={() => router.push("/formulaire")}
                key={index}
                style={[styles.tip, { borderLeftColor: tip.color }]}
              >
                <Text style={styles.tipEmoji}>{tip.emoji}</Text>
                <Text style={styles.tipText}>{tip.text}</Text>

                <CircleChevronRight
                  size={20}
                  color={Colors.primary}
                  strokeWidth={2.5}
                />
              </TouchableOpacity>
            ))}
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
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 40,
    alignItems: "center",
  },
  headerContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    marginBottom: 12,
  },
  title: {
    fontSize: 36,
    fontWeight: "bold",
    color: Colors.primary,
  },
  subtitle: {
    fontSize: 18,
    color: Colors.gray[600],
    fontWeight: "500",
  },
  section: {
    marginBottom: 40,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 20,
    gap: 10,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: Colors.primary,
  },
  createOption: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.white,
    marginHorizontal: 20,
    marginBottom: 16,
    padding: 24,
    borderRadius: 20,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  createIconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: "center",
    alignItems: "center",
  },
  createOptionContent: {
    flex: 1,
    marginLeft: 20,
  },
  createOptionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: Colors.primary,
    marginBottom: 6,
  },
  createOptionSubtitle: {
    fontSize: 15,
    color: Colors.gray[600],
    fontWeight: "500",
  },
  createOptionArrow: {
    width: 32,
    height: 32,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.gray[100],
    borderRadius: 16,
  },
  arrowText: {
    fontSize: 24,
    color: Colors.gray[500],
    fontWeight: "300",
  },
  quickToolsGrid: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingHorizontal: 20,
  },
  quickTool: {
    alignItems: "center",
    gap: 12,
  },
  quickToolIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  quickToolTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: Colors.primary,
  },
  draftsContainer: {
    paddingHorizontal: 20,
  },
  emptyState: {
    backgroundColor: Colors.white,
    padding: 40,
    borderRadius: 20,
    alignItems: "center",
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
  },
  emptyStateIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.gray[100],
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  emptyStateTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: Colors.primary,
    marginBottom: 12,
  },
  emptyStateSubtitle: {
    fontSize: 15,
    color: Colors.gray[600],
    textAlign: "center",
    lineHeight: 22,
    fontWeight: "500",
  },
  tipsContainer: {
    paddingHorizontal: 20,
    gap: 16,
  },
  tip: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.white,
    padding: 20,
    borderRadius: 16,
    gap: 16,
    borderLeftWidth: 4,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 2,
  },
  tipEmoji: {
    fontSize: 24,
  },
  tipText: {
    flex: 1,
    fontSize: 15,
    color: Colors.primary,
    lineHeight: 22,
    fontWeight: "500",
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
  },
  recipeCard: {
    flexDirection: "row",
    backgroundColor: Colors.white,
    borderRadius: 16,
    marginBottom: 16,
    overflow: "hidden",
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  recipeImage: {
    width: 100,
    height: 100,
    resizeMode: "cover",
  },
  recipeContent: {
    flex: 1,
    padding: 16,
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
    marginBottom: 12,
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
    color: Colors.secondary,
    fontWeight: "500",
  },
  favoriteButton: {
    padding: 16,
    justifyContent: "center",
    alignItems: "center",
  },
});
