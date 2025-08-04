import { Colors } from "@/Color";
import AuthContext from "@/context/authContext";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack, useRouter } from "expo-router";

import { ArrowLeft } from "lucide-react-native";
import { StyleSheet, TouchableOpacity } from "react-native";

const queryClient = new QueryClient();

export default function RootLayout() {
  const router = useRouter();
  return (
    <QueryClientProvider client={queryClient}>
      <AuthContext>
        <Stack>
          <Stack.Screen name="index" options={{ headerShown: false }} />
          <Stack.Screen name="(auth)" options={{ headerShown: false }} />
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="listFollow" options={{ headerShown: false }} />
          <Stack.Screen
            name="foodScreen"
            options={{
              title: "Recette",
              headerTransparent: true,
              headerLeft: () => (
                <TouchableOpacity
                  style={styles.backButton}
                  onPress={() => router.back()}
                >
                  <ArrowLeft size={24} color={Colors.white} strokeWidth={2} />
                </TouchableOpacity>
              ),
            }}
          />
          <Stack.Screen
            name="cooking"
            options={{
              headerShown: false,
              title: "Mode cuisson",
              headerStyle: {
                backgroundColor: Colors.primary,
              },
              headerTitleStyle: {
                fontSize: 24,
                color: Colors.white,
              },
              headerLeft: () => (
                <TouchableOpacity
                  style={styles.backButton}
                  onPress={() => router.back()}
                >
                  <ArrowLeft size={24} color={Colors.white} strokeWidth={2} />
                </TouchableOpacity>
              ),
            }}
          />
          <Stack.Screen
            name="listeRecettes"
            options={{
              title: "Ma liste de recettes",
              headerStyle: { backgroundColor: Colors.background },
              headerTitleStyle: {
                fontSize: 24,
                color: Colors.primary,
                fontWeight:'bold'
              },
              headerLeft: () => (
                <TouchableOpacity
                  style={styles.backButton}
                  onPress={() => router.back()}
                >
                  <ArrowLeft size={24} color={Colors.white} strokeWidth={2} />
                </TouchableOpacity>
              ),
            }}
          />
        </Stack>
      </AuthContext>
    </QueryClientProvider>
  );
}

const styles = StyleSheet.create({
  headerActions: {
    flexDirection: "row",
    gap: 12,
  },
  actionButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  backButton: {
    width: 30,
    height: 30,
    borderRadius: 20,
    backgroundColor: Colors.primary,
    justifyContent: "center",
    alignItems: "center",
  },
});
