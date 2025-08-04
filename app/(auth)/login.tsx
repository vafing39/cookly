import { Colors } from "@/Color";
import { useAuth } from "@/context/authContext";
import { supabase } from "@/supabase";
import { Link, useRouter } from "expo-router";
import {
  ChefHat,
  Eye,
  EyeOff,
  Heart,
  Lock,
  Mail,
  Sparkles,
} from "lucide-react-native";
import React, { useState } from "react";
import {
  AppState,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

AppState.addEventListener("change", (state) => {
  if (state === "active") {
    supabase.auth.startAutoRefresh();
  } else {
    supabase.auth.stopAutoRefresh();
  }
});

const Login = () => {

  const router = useRouter()
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {}
  );
  const {signIn} = useAuth()
  

  //Validation de formulaire
  const validateForm = () => {
    const newErrors: { email?: string; password?: string } = {};

    if (!email) {
      newErrors.email = "L'email est obligatoire";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Format de l'email invalide";
    }

    if (!password) {
      newErrors.password = "Le mot de passe est requis";
    } else if (password.length < 7) {
      newErrors.password =
        "Le mot de passe doit contenir au moins 8 caractères";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  async function signInWithEmail() {
    if (!validateForm()) {
      return;
    }
    signIn(email, password)
  }
  

  return (
    <SafeAreaView style={styles.container}>
      {/* Background decorations */}
      <View style={styles.backgroundDecorations}>
        <View style={[styles.decoration, styles.decoration1]} />
        <View style={[styles.decoration, styles.decoration2]} />
        <View style={[styles.decoration, styles.decoration3]} />
        <Sparkles size={24} color={Colors.accent} style={styles.sparkle1} />
        <Heart size={20} color={Colors.secondary} style={styles.sparkle2} />
        <Sparkles size={16} color={Colors.tertiary} style={styles.sparkle3} />
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          {/* Header with gradient background */}
          <View style={styles.header}>
            <View style={styles.logoContainer}>
              <View style={styles.logoBackground}>
                <ChefHat size={48} color={Colors.white} />
              </View>
              <View style={styles.logoShadow} />
            </View>
            <Text style={styles.title}>Bon retour !</Text>
            <Text style={styles.subtitle}>
              Connectez-vous pour découvrir de nouvelles recettes délicieuses
            </Text>
          </View>

          {/* Form with enhanced styling */}
          <View style={styles.formContainer}>
            <View style={styles.form}>
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Email</Text>
                <View
                  style={[
                    styles.inputContainer,
                    errors.email && styles.inputError,
                  ]}
                >
                  <View style={styles.iconBackground}>
                    <Mail size={20} color={Colors.primary} />
                  </View>
                  <TextInput
                    style={styles.input}
                    placeholder="votre@email.com"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                    placeholderTextColor={Colors.gray[400]}
                  />
                </View>
                {errors.email && (
                  <Text style={styles.errorText}>{errors.email}</Text>
                )}
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Mot de passe</Text>
                <View
                  style={[
                    styles.inputContainer,
                    errors.password && styles.inputError,
                  ]}
                >
                  <View style={styles.iconBackground}>
                    <Lock size={20} color={Colors.primary} />
                  </View>
                  <TextInput
                    style={styles.input}
                    placeholder="••••••••"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!showPassword}
                    placeholderTextColor={Colors.gray[400]}
                  />
                  <TouchableOpacity
                    onPress={() => setShowPassword(!showPassword)}
                    style={styles.eyeButton}
                  >
                    {showPassword ? (
                      <EyeOff size={20} color={Colors.gray[400]} />
                    ) : (
                      <Eye size={20} color={Colors.gray[400]} />
                    )}
                  </TouchableOpacity>
                </View>
                {errors.password && (
                  <Text style={styles.errorText}>{errors.password}</Text>
                )}
              </View>

              <Link href="/(auth)/forgot-password" asChild>
                <TouchableOpacity style={styles.forgotPassword}>
                  <Text style={styles.forgotPasswordText}>
                    Mot de passe oublié ?
                  </Text>
                </TouchableOpacity>
              </Link>

              <TouchableOpacity
                style={[styles.loginButton, loading && styles.buttonDisabled]}
                disabled={loading}
                onPress={() => signInWithEmail()}
              >
                <Text style={styles.loginButtonText}>
                  {loading ? "Connexion..." : "Se connecter"}
                </Text>
                <View style={styles.buttonGlow} />
              </TouchableOpacity>
            </View>

            {/* Social Login with enhanced design */}
            <View style={styles.socialSection}>
              <View style={styles.divider}>
                <View style={styles.dividerLine} />
                <View style={styles.dividerTextContainer}>
                  <Text style={styles.dividerText}>ou continuez avec</Text>
                </View>
                <View style={styles.dividerLine} />
              </View>
            </View>

            {/* Footer with enhanced styling */}
            <View style={styles.footer}>
              <View style={styles.footerContent}>
                <Text style={styles.footerText}>Pas encore de compte ? </Text>
                <Link href="/(auth)/register" asChild>
                  <TouchableOpacity>
                    <Text style={styles.footerLink}>Rejoignez-nous !</Text>
                  </TouchableOpacity>
                </Link>
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  backgroundDecorations: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 0,
  },
  decoration: {
    position: "absolute",
    borderRadius: 100,
  },
  decoration1: {
    width: 200,
    height: 200,
    backgroundColor: Colors.secondaryLight,
    opacity: 0.1,
    top: -50,
    right: -50,
  },
  decoration2: {
    width: 150,
    height: 150,
    backgroundColor: Colors.accent,
    opacity: 0.08,
    bottom: 100,
    left: -30,
  },
  decoration3: {
    width: 100,
    height: 100,
    backgroundColor: Colors.tertiary,
    opacity: 0.12,
    top: 200,
    left: 50,
  },
  sparkle1: {
    position: "absolute",
    top: 150,
    right: 50,
    opacity: 0.6,
  },
  sparkle2: {
    position: "absolute",
    bottom: 300,
    right: 80,
    opacity: 0.4,
  },
  sparkle3: {
    position: "absolute",
    top: 300,
    left: 30,
    opacity: 0.5,
  },
  keyboardView: {
    flex: 1,
    zIndex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  header: {
    alignItems: "center",
    paddingBottom: 10,
    paddingHorizontal: 24,
  },
  logoContainer: {
    position: "relative",
    marginBottom: 24,
    paddingTop: 5,
  },
  logoBackground: {
    width: 90,
    height: 90,
    borderRadius: 50,
    backgroundColor: Colors.primary,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  logoShadow: {
    position: "absolute",
    width: 90,
    height: 90,
    borderRadius: 50,
    backgroundColor: Colors.accent,
    opacity: 0.2,
    top: 4,
    left: 4,
    zIndex: -1,
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    color: Colors.primary,
    marginBottom: 5,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: Colors.gray[600],
    textAlign: "center",
    lineHeight: 24,
    marginBottom: 10,
    paddingHorizontal: 20,
  },
  welcomeStats: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.white,
    borderRadius: 20,
    paddingVertical: 16,
    paddingHorizontal: 24,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  statItem: {
    alignItems: "center",
    flex: 1,
  },
  statNumber: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.primary,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.gray[500],
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: Colors.gray[200],
    marginHorizontal: 16,
  },
  formContainer: {
    flex: 1,
    backgroundColor: Colors.white,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingTop: 32,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
  },
  form: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.black,
    marginBottom: 8,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.gray[50],
    borderRadius: 16,
    paddingHorizontal: 4,
    paddingVertical: 4,
    borderWidth: 2,
    borderColor: Colors.gray[100],
  },
  inputError: {
    borderColor: Colors.error,
    backgroundColor: "#FEF2F2",
  },
  iconBackground: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: Colors.background,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: Colors.black,
    paddingVertical: 12,
  },
  eyeButton: {
    padding: 12,
  },
  errorText: {
    fontSize: 14,
    color: Colors.error,
    marginTop: 4,
    marginLeft: 4,
  },
  forgotPassword: {
    alignSelf: "flex-end",
    marginBottom: 24,
    paddingVertical: 8,
  },
  forgotPasswordText: {
    fontSize: 14,
    color: Colors.accent,
    fontWeight: "600",
  },
  loginButton: {
    backgroundColor: Colors.primary,
    borderRadius: 16,
    paddingVertical: 18,
    alignItems: "center",
    position: "relative",
    overflow: "hidden",
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  loginButtonText: {
    fontSize: 18,
    fontWeight: "600",
    color: Colors.white,
    zIndex: 1,
  },
  buttonGlow: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: Colors.accent,
    opacity: 0.1,
    borderRadius: 16,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  socialSection: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.gray[200],
  },
  dividerTextContainer: {
    backgroundColor: Colors.secondary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginHorizontal: 16,
  },
  dividerText: {
    fontSize: 12,
    color: Colors.white,
    fontWeight: "500",
  },
  socialButtons: {
    flexDirection: "row",
    gap: 12,
  },
  socialButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 16,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  googleButton: {
    backgroundColor: "#4285F4",
  },
  appleButton: {
    backgroundColor: Colors.black,
  },
  socialIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    marginRight: 8,
  },
  socialButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.white,
  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  footerContent: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.background,
    borderRadius: 16,
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  footerText: {
    fontSize: 16,
    color: Colors.gray[600],
  },
  footerLink: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.accent,
  },
});
