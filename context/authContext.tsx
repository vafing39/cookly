import { supabase } from "@/supabase";
import { useRouter } from "expo-router";
import React, { createContext, useContext, useEffect, useState } from "react";
import { Alert, StyleSheet } from "react-native";

const AuthProvider = createContext({
  user: null,
  signIn: async (email: string, password: string) => {},
  signUp: async (email: string, password: string) => {},
  signOut: async () => {},
  following: null,
  followers: null,
  addFollowers: async (userId: any, followers_id: any) => {},
  removeFollowers: async (id: any) => {},
  loading: null,
  getRecipe: async (id: any) => {},
  recipe: null,
  getMesRecettes: async (userId: string) => {},
  mesRecettes: null,
});

export const useAuth = () => useContext(AuthProvider);

const AuthContext = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<any>(null);
  const [followers, setFollowers] = useState(null);
  const [following, setFollowing] = useState<any>(null);
  const [loading, setLoading] = useState<true | false>(true);
  const [recipe, setRecipe] = useState<any>(null);
  const router = useRouter();
  const [mesRecettes, setMesRecettes] = useState<any>(null);

  const getUser = async (id: any) => {
    setLoading(true);
    const { data, error } = await supabase
      .from("users")
      .select("*")
      .eq("id", id);
    if (error) {
      return Alert.alert(
        "Recuperation de l'utilisateur impossible",
        error.message
      );
    } else {
      setUser(data);
      setLoading(false);
      return router.push("/(tabs)/reels");
    }
  };

  const getFollowing = async (id: any) => {
    //avoir la iste des UID des oersonnes qui sont suivies
    setLoading(true);
    const { data, error } = await supabase
      .from("abonnements")
      .select("follow_uid")
      .eq("userId", id);
    if (error)
      console.error("Impossible de recuperer les infos", error.message);
    setFollowing(data);

    setLoading(false);
  };

  const getFollowers = async (id: any) => {
    setLoading(true);
    const { data, error } = await supabase
      .from("abonnements")
      .select("userId")
      .eq("follow_uid", id);
    if (error)
      console.error("Impossible de recuperer les infos", error.message);
    setFollowers(data);

    setLoading(false);
  };

  const addFollowers = async (idUser: any, idFollowers: any) => {
    setLoading(true);
    const { error } = await supabase
      .from("abonnements")
      .insert([{ userId: idUser, follow_uid: idFollowers }])
      .single();
    if (error) console.error("Une erreur est survenue lors de l'ajout");

    setLoading(false);
  };

  const removeFollowers = async (test: number) => {
    setLoading(true);
    const { error } = await supabase
      .from("abonnements")
      .delete()
      .match({ id: test });
    if (error)
      console.error(
        "Une erreur est survenue lors de la suppression",
        error.message
      );

    setLoading(false);
  };

  const signIn = async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email,
      password: password,
    });
    if (error || !data.user) {
      Alert.alert(
        "Connexion échouée",
        error?.message || "Utilisateur non trouvé"
      );
      return;
    }

    const { data: userData, error: userError } = await supabase
      .from("users")
      .select("*")
      .eq("id", id)
      .single();
    if (userError) {
      Alert.alert("Erreur récupération utilisateur", userError.message);
      return;
    }

    setUser(userData);

    return;
  };

  const signUp = async (email: string, password: string, username: string) => {
    //Appeler la fonction signup
    const { data, error } = await supabase.auth.signUp({
      email: email,
      password: password,
    });
    //verifier si le sign up reussi ou pas
    if (error || !data.user) {
      Alert.alert(
        "Creation du compte echouée",
        error?.message || "Utilisateur non trouvé"
      );
      return;
    }

    //inserer dans la basse de donnée
    const { error: errorInsert } = await supabase.from("users").insert({
      id: data.user?.id,
      photo_profil: "",
      username: username,
      email: email,
      biographie: "",
    });
    //verifier s'il y a une erreur lors de linsertion
    if (errorInsert) {
      Alert.alert("Impossible d'inserer", errorInsert.message);
      return;
    }

    //recuperation des données de l'utilisateur à partir de la BD
    const { data: userData, error: userError } = await supabase
      .from("users")
      .select("*")
      .eq("id", data.user.id)
      .single();
    if (userError) {
      Alert.alert("Erreur récupération utilisateur", userError.message);
      return;
    }

    //Mettre à jour le les informations de l'utilisateur
    setUser(userData);
    return;
  };

  const signOut = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) Alert.alert("Deconnexion échouée", error.message);
    router.replace("/(auth)/login");
    setUser(null);
  };

  const getRecipe = async (id: any) => {
    const { data, error } = await supabase
      .from("recettes")
      .select("*")
      .eq("id", id)
      .single();
    if (error) console.error("Impossible de trouver la recette", error.message);
    setRecipe(data);
  };

  // recuprer les recettes d'un utilisateur
  const getMesRecettes = async (userId: string) => {
    setLoading(true);
    const { data, error } = await supabase
      .from("recettes")
      .select("*")
      .eq("userId", userId);
    if (error)
      console.error("Chargement des recettes impossibles", error.message);
    setMesRecettes(data);
    setLoading(false);
  };

  useEffect(() => {

    const restoreSession = async () => {
      const { data, error } = await supabase.auth.getSession();
      if (error) {
        console.error("Erreur récupération session", error);
        return;
      }

      if (data.session?.user) {
        await getUser(data.session.user.id); // Charge les données utilisateur
        await getFollowing(data.session.user.id);
        await getFollowers(data.session.user.id);
      } else {
        setUser(null);
        setFollowers(null);
        setFollowing(null);
      }
    };

    restoreSession();

    const { data: listener } = supabase.auth.onAuthStateChange((_, session) => {
      if (session?.user) {
        getUser(session.user.id);
      } else {
        setUser(null);
      }
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  return (
    <AuthProvider.Provider
      value={{
        loading,
        user,
        signIn,
        signOut,
        signUp,
        following,
        followers,
        addFollowers,
        removeFollowers,
        getRecipe,
        recipe,
        getMesRecettes,
        mesRecettes,
      }}
    >
      {children}
    </AuthProvider.Provider>
  );
};

export default AuthContext;

const styles = StyleSheet.create({});
