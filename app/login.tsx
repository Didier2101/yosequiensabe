import { Colors, Radius, Spacing, Typography } from '@/constants/Colors';
import { Link } from 'expo-router';
import { KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LoginScreen() {
    return (
        <SafeAreaView style={styles.container} edges={['top', 'left', 'right', 'bottom']}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardAvoidingView}
            >
                <View style={styles.content}>
                    {/* Header */}
                    <View style={styles.header}>
                        <View style={styles.logo}>
                            <Text style={styles.logoText}>💡</Text>
                        </View>
                        <Text style={styles.title}>Bienvenido de nuevo</Text>
                        <Text style={styles.subtitle}>Ingresa a tu cuenta para continuar</Text>
                    </View>

                    {/* Formulario */}
                    <View style={styles.form}>
                        <View style={styles.inputContainer}>
                            <Text style={styles.label}>Correo electrónico</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="tu@email.com"
                                placeholderTextColor={Colors.textLight}
                                keyboardType="email-address"
                                autoCapitalize="none"
                                autoCorrect={false}
                            />
                        </View>

                        <View style={styles.inputContainer}>
                            <Text style={styles.label}>Contraseña</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="••••••••"
                                placeholderTextColor={Colors.textLight}
                                secureTextEntry
                                autoCapitalize="none"
                            />
                        </View>

                        <TouchableOpacity style={styles.forgotPassword}>
                            <Text style={styles.forgotPasswordText}>¿Olvidaste tu contraseña?</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.loginButton} activeOpacity={0.8}>
                            <Text style={styles.loginButtonText}>Iniciar Sesión</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Registro */}
                    <View style={styles.registerSection}>
                        <Text style={styles.registerText}>¿No tienes una cuenta?</Text>
                        <Link href="/register-select" asChild>
                            <TouchableOpacity style={styles.registerButton} activeOpacity={0.8}>
                                <Text style={styles.registerButtonText}>Regístrate</Text>
                            </TouchableOpacity>
                        </Link>
                    </View>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.backgroundLight,
    },
    keyboardAvoidingView: {
        flex: 1,
    },
    content: {
        flex: 1,
        paddingHorizontal: Spacing.lg,
        justifyContent: 'space-between',
        paddingVertical: Spacing.lg,
    },
    header: {
        alignItems: 'center',
        paddingTop: Spacing.md,
    },
    logo: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: Colors.white,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: Spacing.md,
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 6,
    },
    logoText: {
        fontSize: 28
    },
    title: {
        fontSize: Typography.xl,
        fontWeight: '700',
        color: Colors.textDark,
        textAlign: 'center',
        marginBottom: Spacing.xs,
    },
    subtitle: {
        fontSize: Typography.sm,
        color: Colors.textLight,
        textAlign: 'center',
        lineHeight: 20,
    },
    form: {
        flex: 1,
        justifyContent: 'center',
        paddingVertical: Spacing.md,
    },
    inputContainer: {
        marginBottom: Spacing.md
    },
    label: {
        fontSize: Typography.sm,
        fontWeight: '600',
        color: Colors.textDark,
        marginBottom: Spacing.xs,
    },
    input: {
        backgroundColor: Colors.white,
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.sm,
        borderRadius: Radius.md,
        fontSize: Typography.base,
        color: Colors.textDark,
        borderWidth: 1,
        borderColor: Colors.white,
        shadowColor: Colors.textDark,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    forgotPassword: {
        alignSelf: 'flex-end',
        marginBottom: Spacing.md,
        marginTop: Spacing.xs,
    },
    forgotPasswordText: {
        fontSize: Typography.sm,
        color: Colors.primary,
        fontWeight: '500',
    },
    loginButton: {
        backgroundColor: Colors.primary,
        paddingVertical: Spacing.md,
        borderRadius: Radius.md,
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 8,
    },
    loginButtonText: {
        color: Colors.white,
        fontSize: Typography.base,
        fontWeight: '700',
        textAlign: 'center',
    },
    registerSection: {
        alignItems: 'center',
        paddingBottom: Spacing.sm,
    },
    registerText: {
        fontSize: Typography.sm,
        color: Colors.textLight,
        marginBottom: Spacing.sm,
        textAlign: 'center',
    },
    registerButton: {
        borderWidth: 2,
        borderColor: Colors.primary,
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.sm,
        borderRadius: Radius.md,
    },
    registerButtonText: {
        color: Colors.primary,
        fontSize: Typography.sm,
        fontWeight: '700',
        textAlign: 'center',
    },
});