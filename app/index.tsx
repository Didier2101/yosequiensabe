import { Colors, Radius, Spacing, Typography } from '@/constants/Colors';
import { Link, useRouter } from 'expo-router';
import { useEffect } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function WelcomeScreen() {
    const router = useRouter();

    // Auto-navegación después de 3 segundos
    useEffect(() => {
        const timer = setTimeout(() => {
            router.push('/register-select');
        }, 3000);

        return () => clearTimeout(timer);
    }, [router]);

    return (
        <SafeAreaView style={styles.container} edges={['top', 'left', 'right', 'bottom']}>
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Contenido Principal */}
                <View style={styles.mainContent}>
                    {/* Logo/Icono */}
                    <View style={styles.logoContainer}>
                        <View style={styles.logo}>
                            <Text style={styles.logoText}>💡</Text>
                        </View>
                    </View>

                    {/* Texto Principal */}
                    <View style={styles.textContainer}>
                        <Text style={styles.title}>Yo Sé Quien Sabe</Text>
                        <Text style={styles.subtitle}>
                            Conectamos tu curiosidad con el conocimiento experto
                        </Text>
                    </View>

                    {/* Indicador de Carga */}
                    <View style={styles.loadingContainer}>
                        <View style={styles.loadingBar}>
                            <View style={styles.loadingProgress} />
                        </View>
                        <Text style={styles.loadingText}>Cargando experiencia...</Text>
                    </View>
                </View>

                {/* Footer con Acción Manual */}
                <View style={styles.footer}>
                    <Text style={styles.footerText}>
                        ¿No quieres esperar?
                    </Text>
                    <Link href="/login" asChild>
                        <TouchableOpacity>
                            <Text style={styles.footerLink}>Ir al Login directamente</Text>
                        </TouchableOpacity>
                    </Link>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.backgroundLight,
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: Spacing.lg,
    },
    mainContent: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    logoContainer: {
        alignItems: 'center',
        marginBottom: Spacing.xxl,
    },
    logo: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: Colors.white,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: Colors.primary,
        shadowOffset: {
            width: 0,
            height: 8,
        },
        shadowOpacity: 0.1,
        shadowRadius: 16,
        elevation: 8,
    },
    logoText: {
        fontSize: 48,
    },
    textContainer: {
        alignItems: 'center',
        marginBottom: Spacing.xxl,
    },
    title: {
        fontSize: Typography.xl4,
        fontWeight: '800',
        color: Colors.primary,
        textAlign: 'center',
        marginBottom: Spacing.md,
        letterSpacing: -0.5,
    },
    subtitle: {
        fontSize: Typography.lg,
        color: Colors.textLight,
        textAlign: 'center',
        lineHeight: 24,
        maxWidth: 280,
    },
    loadingContainer: {
        alignItems: 'center',
        width: '100%',
        maxWidth: 280,
    },
    loadingBar: {
        width: '100%',
        height: 4,
        backgroundColor: Colors.white,
        borderRadius: Radius.sm,
        marginBottom: Spacing.md,
        overflow: 'hidden',
    },
    loadingProgress: {
        height: '100%',
        backgroundColor: Colors.primary,
        borderRadius: Radius.sm,
        width: '30%',
    },
    loadingText: {
        fontSize: Typography.sm,
        color: Colors.textLight,
        textAlign: 'center',
    },
    footer: {
        alignItems: 'center',
        paddingVertical: Spacing.xl,
    },
    footerText: {
        fontSize: Typography.sm,
        color: Colors.textLight,
        marginBottom: Spacing.xs,
        textAlign: 'center',
    },
    footerLink: {
        fontSize: Typography.base,
        color: Colors.primary,
        fontWeight: '600',
        textAlign: 'center',
    },
});