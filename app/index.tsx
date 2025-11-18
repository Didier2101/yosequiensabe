import { Colors, Radius, Spacing, Typography } from '@/constants/Colors';
import { Link, useRouter } from 'expo-router';
import { useEffect, useRef } from 'react';
import { Animated, Dimensions, Easing, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');

// Componente de partícula flotante
const FloatingParticle = ({ delay = 0, duration = 3000 }) => {
    const translateY = useRef(new Animated.Value(0)).current;
    const opacity = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        const animate = () => {
            Animated.loop(
                Animated.sequence([
                    Animated.parallel([
                        Animated.timing(translateY, {
                            toValue: -50,
                            duration: duration,
                            easing: Easing.inOut(Easing.ease),
                            useNativeDriver: true,
                        }),
                        Animated.timing(opacity, {
                            toValue: 1,
                            duration: duration / 3,
                            useNativeDriver: true,
                        }),
                    ]),
                    Animated.timing(opacity, {
                        toValue: 0,
                        duration: duration / 4,
                        useNativeDriver: true,
                    }),
                ])
            ).start();
        };

        const timeout = setTimeout(animate, delay);
        return () => clearTimeout(timeout);
    }, []);

    return (
        <Animated.View
            style={[
                styles.particle,
                {
                    opacity,
                    transform: [{ translateY }],
                },
            ]}
        />
    );
};

export default function WelcomeScreen() {
    const router = useRouter();

    // Animaciones
    const progressAnim = useRef(new Animated.Value(0)).current;
    const fadeInAnim = useRef(new Animated.Value(0)).current;
    const slideUpAnim = useRef(new Animated.Value(30)).current;

    useEffect(() => {
        // Animación de entrada suave
        Animated.parallel([
            Animated.timing(fadeInAnim, {
                toValue: 1,
                duration: 1000,
                useNativeDriver: true,
            }),
            Animated.spring(slideUpAnim, {
                toValue: 0,
                tension: 40,
                friction: 8,
                useNativeDriver: true,
            }),
        ]).start();

        // Animación de progreso
        Animated.timing(progressAnim, {
            toValue: 1,
            duration: 3000,
            easing: Easing.bezier(0.4, 0, 0.2, 1),
            useNativeDriver: false,
        }).start();

        // Auto-navegación después de 3 segundos
        const timer = setTimeout(() => {
            router.push('/register-select');
        }, 3000);

        return () => clearTimeout(timer);
    }, [router]);

    const progressWidth = progressAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['0%', '100%'],
    });

    return (
        <SafeAreaView style={styles.container} edges={['top', 'left', 'right', 'bottom']}>
            {/* Fondo Animado con Círculos y Partículas */}
            <View style={styles.backgroundGradient}>
                {/* Círculos decorativos de fondo */}
                <View style={[styles.decorCircle, styles.decorCircle1]} />
                <View style={[styles.decorCircle, styles.decorCircle2]} />
                <View style={[styles.decorCircle, styles.decorCircle3]} />

                {/* Partículas flotantes */}
                <View style={styles.particlesContainer}>
                    {[...Array(15)].map((_, i) => (
                        <View
                            key={i}
                            style={[
                                styles.particleWrapper,
                                {
                                    left: `${(i * 7 + 10) % 90}%`,
                                    top: `${(i * 11 + 15) % 85}%`,
                                },
                            ]}
                        >
                            <FloatingParticle
                                delay={i * 150}
                                duration={2500 + i * 100}
                            />
                        </View>
                    ))}
                </View>
            </View>

            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <Animated.View
                    style={[
                        styles.mainContent,
                        {
                            opacity: fadeInAnim,
                            transform: [{ translateY: slideUpAnim }],
                        },
                    ]}
                >
                    {/* Logo Simple */}
                    <View style={styles.logoContainer}>
                        <View style={styles.logo}>
                            <Text style={styles.logoText}>💡</Text>
                        </View>
                    </View>

                    {/* Texto Principal */}
                    <View style={styles.textContainer}>
                        <Text style={styles.title}>Yo Sé Quien Sabe</Text>
                        <Text style={styles.titleSecondary}>Lo Que Usted No Sabe</Text>
                        <Text style={styles.subtitle}>
                            Conectamos tu curiosidad con el conocimiento experto
                        </Text>
                    </View>

                    {/* Indicador de Carga */}
                    <View style={styles.loadingContainer}>
                        <View style={styles.loadingBar}>
                            <Animated.View
                                style={[
                                    styles.loadingProgress,
                                    { width: progressWidth }
                                ]}
                            >
                                <View style={styles.progressGlow} />
                            </Animated.View>
                        </View>
                        <Text style={styles.loadingText}>Cargando experiencia...</Text>
                    </View>
                </Animated.View>

                {/* Footer con Acción Manual */}
                <Animated.View
                    style={[
                        styles.footer,
                        { opacity: fadeInAnim }
                    ]}
                >
                    <Text style={styles.footerText}>
                        ¿No quieres esperar?
                    </Text>
                    <Link href="/login" asChild>
                        <TouchableOpacity style={styles.footerButton} activeOpacity={0.8}>
                            <Text style={styles.footerLink}>Ir al Login directamente</Text>
                        </TouchableOpacity>
                    </Link>
                </Animated.View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.backgroundLight,
    },

    // Fondo decorativo animado
    backgroundGradient: {
        position: 'absolute',
        width: width,
        height: height,
        overflow: 'hidden',
    },
    decorCircle: {
        position: 'absolute',
        borderRadius: 9999,
        backgroundColor: Colors.primary + '08',
    },
    decorCircle1: {
        width: 300,
        height: 300,
        top: -100,
        right: -50,
    },
    decorCircle2: {
        width: 200,
        height: 200,
        bottom: 100,
        left: -50,
    },
    decorCircle3: {
        width: 150,
        height: 150,
        top: '40%',
        right: -30,
    },

    // Partículas flotantes
    particlesContainer: {
        ...StyleSheet.absoluteFillObject,
    },
    particleWrapper: {
        position: 'absolute',
    },
    particle: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: Colors.primary + '50',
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

    // Logo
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
        shadowOpacity: 0.15,
        shadowRadius: 20,
        elevation: 10,
    },
    logoText: {
        fontSize: 48,
    },

    // Texto
    textContainer: {
        alignItems: 'center',
        marginBottom: Spacing.xxl,
    },
    title: {
        fontSize: Typography.xl3,
        fontWeight: '800',
        color: Colors.primary,
        textAlign: 'center',
        marginBottom: Spacing.xs,
        letterSpacing: -0.5,
    },
    titleSecondary: {
        fontSize: Typography.lg,
        fontWeight: '700',
        color: Colors.primary,
        textAlign: 'center',
        marginBottom: Spacing.md,
        opacity: 0.8,
    },
    subtitle: {
        fontSize: Typography.base,
        color: Colors.textLight,
        textAlign: 'center',
        lineHeight: 24,
        maxWidth: 280,
    },

    // Barra de carga con brillo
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
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 4,
        elevation: 3,
    },
    loadingProgress: {
        height: '100%',
        backgroundColor: Colors.primary,
        borderRadius: Radius.sm,
        position: 'relative',
    },
    progressGlow: {
        position: 'absolute',
        right: 0,
        width: 30,
        height: '100%',
        backgroundColor: Colors.white,
        opacity: 0.5,
    },
    loadingText: {
        fontSize: Typography.sm,
        color: Colors.textLight,
        textAlign: 'center',
    },

    // Footer
    footer: {
        alignItems: 'center',
        paddingVertical: Spacing.xl,
    },
    footerText: {
        fontSize: Typography.sm,
        color: Colors.textLight,
        marginBottom: Spacing.sm,
        textAlign: 'center',
    },
    footerButton: {
        backgroundColor: Colors.white,
        paddingVertical: Spacing.sm,
        paddingHorizontal: Spacing.lg,
        borderRadius: Radius.full,
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.12,
        shadowRadius: 8,
        elevation: 4,
    },
    footerLink: {
        fontSize: Typography.base,
        color: Colors.primary,
        fontWeight: '600',
        textAlign: 'center',
    },
});