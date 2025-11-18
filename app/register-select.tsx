import { Colors, Radius, Spacing, Typography } from '@/constants/Colors';
import { Link, useRouter } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function RegisterSelectScreen() {
    const router = useRouter();

    return (
        <SafeAreaView style={styles.container} edges={['top', 'left', 'right', 'bottom']}>
            <View style={styles.content}>
                {/* Header */}
                <View style={styles.header}>
                    <View style={styles.logo}>
                        <Text style={styles.logoText}>💡</Text>
                    </View>
                    <Text style={styles.title}>Crear cuenta</Text>
                    <Text style={styles.subtitle}>Selecciona el tipo de usuario que eres</Text>
                </View>

                {/* Opciones */}
                <View style={styles.optionsContainer}>
                    <TouchableOpacity
                        style={styles.optionCard}
                        activeOpacity={0.8}
                        onPress={() => router.push('/register-asesorado')}
                    >
                        <View style={styles.optionIcon}>
                            <Text style={styles.optionEmoji}>🎯</Text>
                        </View>
                        <Text style={styles.optionTitle}>Asesorado</Text>
                        <Text style={styles.optionDescription}>
                            Busco orientación y conocimiento experto para mi empresa
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.optionCard}
                        activeOpacity={0.8}
                        onPress={() => router.push('/register-experto')}
                    >
                        <View style={styles.optionIcon}>
                            <Text style={styles.optionEmoji}>⭐</Text>
                        </View>
                        <Text style={styles.optionTitle}>Experto</Text>
                        <Text style={styles.optionDescription}>
                            Quiero compartir mi conocimiento y experiencia profesional
                        </Text>
                    </TouchableOpacity>
                </View>

                {/* Footer */}
                <View style={styles.footer}>
                    <Text style={styles.footerText}>¿Ya tienes una cuenta?</Text>
                    <Link href="/login" asChild>
                        <TouchableOpacity>
                            <Text style={styles.footerLink}>Iniciar Sesión</Text>
                        </TouchableOpacity>
                    </Link>
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.backgroundLight,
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
        fontSize: 28,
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
    optionsContainer: {
        flex: 1,
        justifyContent: 'center',
        gap: Spacing.md,
        paddingVertical: Spacing.md,
    },
    optionCard: {
        backgroundColor: Colors.white,
        padding: Spacing.lg,
        borderRadius: Radius.lg,
        alignItems: 'center',
        shadowColor: Colors.textDark,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 4,
        borderWidth: 2,
        borderColor: 'transparent',
    },
    optionIcon: {
        width: 50,
        height: 50,
        backgroundColor: Colors.backgroundLight,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: Spacing.sm,
    },
    optionEmoji: {
        fontSize: 24,
    },
    optionTitle: {
        fontSize: Typography.lg,
        fontWeight: '700',
        color: Colors.textDark,
        marginBottom: Spacing.xs,
    },
    optionDescription: {
        fontSize: Typography.xs,
        color: Colors.textLight,
        textAlign: 'center',
        lineHeight: 18,
    },
    footer: {
        alignItems: 'center',
        paddingBottom: Spacing.sm,
    },
    footerText: {
        fontSize: Typography.sm,
        color: Colors.textLight,
        marginBottom: Spacing.xs,
        textAlign: 'center',
    },
    footerLink: {
        fontSize: Typography.sm,
        color: Colors.primary,
        fontWeight: '600',
        textAlign: 'center',
    },
});