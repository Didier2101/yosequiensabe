import { Colors, Radius, Spacing, Typography } from '@/constants/Colors';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8FAFB',
    },
    scrollContent: {
        flexGrow: 1,
    },

    // Header
    header: {
        height: 4,
        width: '100%',
    },
    headerAccent: {
        height: '100%',
        width: '40%',
        backgroundColor: Colors.primary,
    },

    // Main Content
    mainContent: {
        flex: 1,
        paddingHorizontal: Spacing.xl,
        justifyContent: 'center',
        alignItems: 'center',
        paddingTop: Spacing.xxl,
    },

    // Logo Empresarial
    logoContainer: {
        position: 'relative',
        marginBottom: Spacing.xxl * 1.5,
    },
    logoOuter: {
        width: 140,
        height: 140,
        borderRadius: 70,
        backgroundColor: Colors.white,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 3,
        borderColor: Colors.primary,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 6,
    },
    logoInner: {
        width: 110,
        height: 110,
        borderRadius: 55,
        backgroundColor: Colors.primary + '15',
        justifyContent: 'center',
        alignItems: 'center',
    },
    logoIcon: {
        fontSize: 52,
    },
    logoBadge: {
        position: 'absolute',
        bottom: 0,
        right: -5,
        backgroundColor: Colors.primary,
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: Radius.full,
        borderWidth: 3,
        borderColor: '#F8FAFB',
    },
    badgeText: {
        fontSize: 10,
        fontWeight: '800',
        color: Colors.white,
        letterSpacing: 1,
    },

    // Branding
    brandingContainer: {
        alignItems: 'center',
        marginBottom: Spacing.xxl,
    },
    brandName: {
        fontSize: 28,
        fontWeight: '800',
        color: Colors.primary,
        textAlign: 'center',
        letterSpacing: 1.5,
        marginBottom: Spacing.xs,
    },
    brandTagline: {
        fontSize: Typography.lg,
        fontWeight: '600',
        color: Colors.textLight,
        textAlign: 'center',
        letterSpacing: 0.5,
        marginBottom: Spacing.lg,
    },
    divider: {
        width: 80,
        height: 3,
        backgroundColor: Colors.primary,
        marginBottom: Spacing.lg,
        borderRadius: Radius.sm,
    },
    brandDescription: {
        fontSize: Typography.sm,
        color: Colors.textLight,
        textAlign: 'center',
        lineHeight: 20,
        maxWidth: 320,
        opacity: 0.8,
    },

    // Features
    featuresContainer: {
        flexDirection: 'row',
        gap: Spacing.md,
        marginBottom: Spacing.xxl,
        paddingHorizontal: Spacing.sm,
    },
    featureCard: {
        flex: 1,
        backgroundColor: Colors.white,
        paddingVertical: Spacing.lg,
        paddingHorizontal: Spacing.sm,
        borderRadius: Radius.lg,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 3,
        borderWidth: 1,
        borderColor: Colors.primary + '10',
    },
    featureIcon: {
        fontSize: 28,
        marginBottom: Spacing.xs,
    },
    featureText: {
        fontSize: 11,
        fontWeight: '600',
        color: Colors.primary,
        textAlign: 'center',
        letterSpacing: 0.3,
    },

    // Progress
    progressContainer: {
        alignItems: 'center',
        width: '100%',
        maxWidth: 300,
    },
    progressTrack: {
        width: '100%',
        height: 6,
        backgroundColor: Colors.white,
        borderRadius: Radius.full,
        marginBottom: Spacing.md,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: Colors.primary + '20',
    },
    progressFill: {
        height: '100%',
        backgroundColor: Colors.primary,
        width: '35%',
        borderRadius: Radius.full,
    },
    progressText: {
        fontSize: Typography.sm,
        color: Colors.textLight,
        fontWeight: '500',
        letterSpacing: 0.3,
    },

    // Footer
    footer: {
        alignItems: 'center',
        paddingVertical: Spacing.xxl,
        paddingHorizontal: Spacing.xl,
    },
    footerDivider: {
        width: '100%',
        height: 1,
        backgroundColor: Colors.primary + '15',
        marginBottom: Spacing.lg,
    },
    footerQuestion: {
        fontSize: Typography.sm,
        color: Colors.textLight,
        marginBottom: Spacing.md,
        fontWeight: '500',
    },
    loginButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.white,
        paddingVertical: Spacing.md,
        paddingHorizontal: Spacing.xl,
        borderRadius: Radius.lg,
        borderWidth: 2,
        borderColor: Colors.primary,
        shadowColor: Colors.primary,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
        marginBottom: Spacing.lg,
    },
    loginButtonText: {
        fontSize: Typography.base,
        color: Colors.primary,
        fontWeight: '700',
        letterSpacing: 0.5,
        marginRight: Spacing.xs,
    },
    loginArrow: {
        fontSize: Typography.lg,
        color: Colors.primary,
        fontWeight: '600',
    },
    footerNote: {
        fontSize: 10,
        color: Colors.textLight,
        opacity: 0.6,
        textAlign: 'center',
        letterSpacing: 0.2,
    },
});