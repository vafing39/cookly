import { Colors } from "@/Color";
import { useAuth } from "@/context/authContext";
import { Link, useRouter } from "expo-router";

import {
  ChefHat,
  Eye,
  EyeOff,
  Heart,
  Lock,
  Mail,
  Sparkles,
  Star,
  User,
} from "lucide-react-native";
import React, { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const register = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{
    username?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
  }>({});
  const [acceptTerms, setAcceptTerms] = useState(false);
  const { signUp } = useAuth()

  const validateForm = () => {
    const newErrors: typeof errors = {};

    if (!formData.username) {
      newErrors.username = "Le nom d'utilisateur est obligatoire";
    } else if (formData.username.length < 3) {
      newErrors.username =
        "Le nom d'utilisateur doit contenir au moins 3 caractères";
    }

    if (!formData.email) {
      newErrors.email = "L'email est requis";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Format d'email invalide";
    }

    if (!formData.password) {
      newErrors.password = "Le mot de passe est requis";
    } else if (formData.password.length < 7) {
      newErrors.password =
        "Le mot de passe doit contenir au moins 8 caractères";
    } 
    //else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
    //  newErrors.password =
     //   "Le mot de passe doit contenir au moins une majuscule, une minuscule et un chiffre";
    //}

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Veuillez confirmer votre mot de passe";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Les mots de passe ne correspondent pas";
    }

    if (!acceptTerms) {
      Alert.alert(
        "Conditions d'utilisation",
        "Veuillez accepter les conditions d'utilisation"
      );
      return false;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const updateFormData = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  async function signUpWithEmail() {
    if(!validateForm) return

    signUp(formData.email, formData.password, formData.username)
    router.replace('/(tabs)/reels')
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Background decorations */}
      <View style={styles.backgroundDecorations}>
        <View style={[styles.decoration, styles.decoration1]} />
        <View style={[styles.decoration, styles.decoration2]} />
        <View style={[styles.decoration, styles.decoration3]} />
        <View style={[styles.decoration, styles.decoration4]} />
        <Star size={20} color={Colors.warning} style={styles.sparkle1} />
        <Sparkles size={18} color={Colors.accent} style={styles.sparkle2} />
        <Heart size={16} color={Colors.secondary} style={styles.sparkle3} />
        <Sparkles size={14} color={Colors.tertiary} style={styles.sparkle4} />
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header with enhanced design */}
          <View style={styles.header}>
            <View style={styles.logoContainer}>
              <View style={styles.logoBackground}>
                <ChefHat size={48} color={Colors.white} />
              </View>
              <View style={styles.logoAccent} />
            </View>
            <Text style={styles.title}>Rejoignez-nous !</Text>
            <Text style={styles.subtitle}>
              Créez votre compte et découvrez une communauté passionnée de
              cuisine
            </Text>

            {/* Benefits showcase */}
            <View style={styles.benefitsContainer}>
              <View style={styles.benefitItem}>
                <View
                  style={[
                    styles.benefitIcon,
                    { backgroundColor: Colors.success },
                  ]}
                >
                  <Sparkles size={16} color={Colors.white} />
                </View>
                <Text style={styles.benefitText}>Recettes innovantes</Text>
              </View>
              <View style={styles.benefitItem}>
                <View
                  style={[
                    styles.benefitIcon,
                    { backgroundColor: Colors.accent },
                  ]}
                >
                  <Heart size={16} color={Colors.white} />
                </View>
                <Text style={styles.benefitText}>Communauté bienveillante</Text>
              </View>
              <View style={styles.benefitItem}>
                <View
                  style={[
                    styles.benefitIcon,
                    { backgroundColor: Colors.warning },
                  ]}
                >
                  <Star size={16} color={Colors.white} />
                </View>
                <Text style={styles.benefitText}>Suggestions IA</Text>
              </View>
            </View>
          </View>

          {/* Form with enhanced styling */}
          <View style={styles.formContainer}>
            <View style={styles.form}>
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Nom d'utilisateur</Text>
                <View
                  style={[
                    styles.inputContainer,
                    errors.username && styles.inputError,
                  ]}
                >
                  <View
                    style={[
                      styles.iconBackground,
                      { backgroundColor: Colors.success + "20" },
                    ]}
                  >
                    <User size={20} color={Colors.success} />
                  </View>
                  <TextInput
                    style={styles.input}
                    placeholder="chef_master"
                    value={formData.username}
                    onChangeText={(value) => updateFormData("username", value)}
                    autoCapitalize="none"
                    autoCorrect={false}
                    placeholderTextColor={Colors.gray[400]}
                  />
                </View>
                {errors.username && (
                  <Text style={styles.errorText}>{errors.username}</Text>
                )}
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Email</Text>
                <View
                  style={[
                    styles.inputContainer,
                    errors.email && styles.inputError,
                  ]}
                >
                  <View
                    style={[
                      styles.iconBackground,
                      { backgroundColor: Colors.accent + "20" },
                    ]}
                  >
                    <Mail size={20} color={Colors.accent} />
                  </View>
                  <TextInput
                    style={styles.input}
                    placeholder="votre@email.com"
                    value={formData.email}
                    onChangeText={(value) => updateFormData("email", value)}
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
                  <View
                    style={[
                      styles.iconBackground,
                      { backgroundColor: Colors.primary + "20" },
                    ]}
                  >
                    <Lock size={20} color={Colors.primary} />
                  </View>
                  <TextInput
                    style={styles.input}
                    placeholder="••••••••"
                    value={formData.password}
                    onChangeText={(value) => updateFormData("password", value)}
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

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Confirmer le mot de passe</Text>
                <View
                  style={[
                    styles.inputContainer,
                    errors.confirmPassword && styles.inputError,
                  ]}
                >
                  <View
                    style={[
                      styles.iconBackground,
                      { backgroundColor: Colors.secondary + "20" },
                    ]}
                  >
                    <Lock size={20} color={Colors.secondary} />
                  </View>
                  <TextInput
                    style={styles.input}
                    placeholder="••••••••"
                    value={formData.confirmPassword}
                    onChangeText={(value) =>
                      updateFormData("confirmPassword", value)
                    }
                    secureTextEntry={!showConfirmPassword}
                    placeholderTextColor={Colors.gray[400]}
                  />
                  <TouchableOpacity
                    onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                    style={styles.eyeButton}
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={20} color={Colors.gray[400]} />
                    ) : (
                      <Eye size={20} color={Colors.gray[400]} />
                    )}
                  </TouchableOpacity>
                </View>
                {errors.confirmPassword && (
                  <Text style={styles.errorText}>{errors.confirmPassword}</Text>
                )}
              </View>

              {/* Enhanced Terms and Conditions */}
              <TouchableOpacity
                style={styles.termsContainer}
                onPress={() => setAcceptTerms(!acceptTerms)}
              >
                <View
                  style={[
                    styles.checkbox,
                    acceptTerms && styles.checkboxChecked,
                  ]}
                >
                  {acceptTerms && <Text style={styles.checkmark}>✓</Text>}
                </View>
                <View style={styles.termsTextContainer}>
                  <Text style={styles.termsText}>
                    J'accepte les{" "}
                    <Text style={styles.termsLink}>
                      conditions d'utilisation
                    </Text>{" "}
                    et la{" "}
                    <Text style={styles.termsLink}>
                      politique de confidentialité
                    </Text>
                  </Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.registerButton,
                  loading && styles.buttonDisabled,
                ]}
                disabled={loading}
                onPress={() => signUpWithEmail()}
              >
                <Text style={styles.registerButtonText}>
                  {loading ? "Création du compte..." : "Créer mon compte"}
                </Text>
                <View style={styles.buttonGlow} />
              </TouchableOpacity>
            </View>

            {/* Enhanced Social Register */}
            <View style={styles.socialSection}>
              <View style={styles.divider}>
                <View style={styles.dividerLine} />
                <View style={styles.dividerTextContainer}>
                  <Text style={styles.dividerText}>ou inscrivez-vous avec</Text>
                </View>
                <View style={styles.dividerLine} />
              </View>
            </View>

            {/* Enhanced Footer */}
            <View style={styles.footer}>
              <View style={styles.footerContent}>
                <Text style={styles.footerText}>Déjà un compte ? </Text>
                <Link href="/(auth)/login" asChild>
                  <TouchableOpacity>
                    <Text style={styles.footerLink}>Connectez-vous !</Text>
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

export default register;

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
    width: 180,
    height: 180,
    backgroundColor: Colors.accent,
    opacity: 0.1,
    top: -40,
    right: -60,
  },
  decoration2: {
    width: 120,
    height: 120,
    backgroundColor: Colors.secondary,
    opacity: 0.15,
    bottom: 200,
    left: -40,
  },
  decoration3: {
    width: 90,
    height: 90,
    backgroundColor: Colors.success,
    opacity: 0.12,
    top: 180,
    left: 40,
  },
  decoration4: {
    width: 60,
    height: 60,
    backgroundColor: Colors.warning,
    opacity: 0.2,
    bottom: 400,
    right: 30,
  },
  sparkle1: {
    position: "absolute",
    top: 120,
    right: 60,
    opacity: 0.7,
  },
  sparkle2: {
    position: "absolute",
    bottom: 350,
    right: 90,
    opacity: 0.6,
  },
  sparkle3: {
    position: "absolute",
    top: 250,
    left: 20,
    opacity: 0.5,
  },
  sparkle4: {
    position: "absolute",
    bottom: 150,
    left: 70,
    opacity: 0.4,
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
    paddingTop: 40,
    paddingBottom: 32,
    paddingHorizontal: 24,
  },
  logoContainer: {
    position: "relative",
    marginBottom: 24,
  },
  logoBackground: {
    width: 100,
    height: 100,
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
  logoAccent: {
    position: "absolute",
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.accent,
    opacity: 0.2,
    top: 6,
    left: 6,
    zIndex: -1,
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    color: Colors.primary,
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: Colors.gray[600],
    textAlign: "center",
    lineHeight: 24,
    marginBottom: 24,
    paddingHorizontal: 20,
  },
  benefitsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
    backgroundColor: Colors.white,
    borderRadius: 20,
    paddingVertical: 16,
    paddingHorizontal: 12,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  benefitItem: {
    alignItems: "center",
    flex: 1,
  },
  benefitIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  benefitText: {
    fontSize: 11,
    color: Colors.gray[600],
    textAlign: "center",
    fontWeight: "500",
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
    marginBottom: 24,
  },
  inputGroup: {
    marginBottom: 16,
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
  termsContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 24,
    backgroundColor: Colors.background,
    borderRadius: 12,
    padding: 16,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: Colors.gray[300],
    marginRight: 12,
    marginTop: 2,
    justifyContent: "center",
    alignItems: "center",
  },
  checkboxChecked: {
    backgroundColor: Colors.success,
    borderColor: Colors.success,
  },
  checkmark: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: "bold",
  },
  termsTextContainer: {
    flex: 1,
  },
  termsText: {
    fontSize: 14,
    color: Colors.gray[600],
    lineHeight: 20,
  },
  termsLink: {
    color: Colors.accent,
    fontWeight: "600",
  },
  registerButton: {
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
  registerButtonText: {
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
    marginBottom: 24,
  },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.gray[200],
  },
  dividerTextContainer: {
    backgroundColor: Colors.tertiary,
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
    paddingVertical: 16,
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
