import { Colors, Radius, Spacing, Typography } from '@/constants/Colors';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function RegisterExpertoScreen() {
    const router = useRouter();
    const [acceptedTerms, setAcceptedTerms] = useState(false);

    return (
        <SafeAreaView style={styles.container} edges={['top', 'left', 'right', 'bottom']}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardAvoidingView}
            >
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                >
                    {/* Header */}
                    <View style={styles.header}>
                        <TouchableOpacity
                            style={styles.backButton}
                            onPress={() => router.back()}
                        >
                            <Text style={styles.backButtonText}>← Volver</Text>
                        </TouchableOpacity>
                        <Text style={styles.title}>Registro Experto</Text>
                        <Text style={styles.subtitle}>
                            Completa tus datos para registrarte en la plataforma. Importante el tipo de empresa ya que este es un key de correlación.
                        </Text>
                    </View>

                    {/* Formulario */}
                    <View style={styles.form}>
                        {/* Tipo de Identificación */}
                        <View style={styles.inputContainer}>
                            <Text style={styles.label}>Tipo de identificación</Text>
                            <View style={styles.pickerContainer}>
                                <Text style={styles.pickerPlaceholder}>Seleccionar tipo</Text>
                            </View>
                            <View style={styles.radioGroup}>
                                <TouchableOpacity style={styles.radioOption}>
                                    <View style={styles.radio} />
                                    <Text style={styles.radioLabel}>Persona Natural</Text>
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.radioOption}>
                                    <View style={styles.radio} />
                                    <Text style={styles.radioLabel}>Persona Jurídica</Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* Número de identificación */}
                        <View style={styles.inputContainer}>
                            <Text style={styles.label}>Número de identificación</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="Ej: 12334567890"
                                placeholderTextColor={Colors.textLight}
                                keyboardType="numeric"
                            />
                        </View>

                        {/* Nombre completo */}
                        <View style={styles.inputContainer}>
                            <Text style={styles.label}>Nombre completo</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="Ingresa tu nombre completo"
                                placeholderTextColor={Colors.textLight}
                                autoCapitalize="words"
                            />
                        </View>

                        {/* Correo electrónico */}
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

                        {/* Contraseña */}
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

                        {/* Sector según DANE */}
                        <View style={styles.inputContainer}>
                            <Text style={styles.label}>Sector según DANE</Text>
                            <View style={styles.pickerContainer}>
                                <Text style={styles.pickerPlaceholder}>Seleccionar sector</Text>
                            </View>
                            <View style={styles.chipGroup}>
                                <View style={styles.chip}><Text style={styles.chipText}>Agropecuario</Text></View>
                                <View style={styles.chip}><Text style={styles.chipText}>Industrial</Text></View>
                                <View style={styles.chip}><Text style={styles.chipText}>Construcción</Text></View>
                                <View style={styles.chip}><Text style={styles.chipText}>Comercio</Text></View>
                                <View style={styles.chip}><Text style={styles.chipText}>Servicios</Text></View>
                            </View>
                        </View>

                        {/* Tamaño de empresa */}
                        <View style={styles.inputContainer}>
                            <Text style={styles.label}>Tamaño de empresa</Text>
                            <View style={styles.pickerContainer}>
                                <Text style={styles.pickerPlaceholder}>Seleccionar tamaño</Text>
                            </View>
                            <View style={styles.chipGroup}>
                                <View style={styles.chip}><Text style={styles.chipText}>Microempresa</Text></View>
                                <View style={styles.chip}><Text style={styles.chipText}>Pequeña empresa</Text></View>
                                <View style={styles.chip}><Text style={styles.chipText}>Mediana empresa</Text></View>
                                <View style={styles.chip}><Text style={styles.chipText}>Gran empresa</Text></View>
                            </View>
                        </View>

                        {/* Perfil de LinkedIn */}
                        <View style={styles.inputContainer}>
                            <Text style={styles.label}>Perfil de LinkedIn</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="https://linkedin.com/in/tu-perfil"
                                placeholderTextColor={Colors.textLight}
                                keyboardType="url"
                                autoCapitalize="none"
                                autoCorrect={false}
                            />
                        </View>

                        {/* Temas de expertise */}
                        <View style={styles.inputContainer}>
                            <Text style={styles.label}>Temas de expertise</Text>
                            <View style={styles.pickerContainer}>
                                <Text style={styles.pickerPlaceholder}>Seleccionar temas de expertise</Text>
                            </View>
                        </View>

                        {/* Años de experiencia */}
                        <View style={styles.inputContainer}>
                            <Text style={styles.label}>Años de experiencia</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="Ej: 5"
                                placeholderTextColor={Colors.textLight}
                                keyboardType="numeric"
                            />
                        </View>

                        {/* Disponibilidad */}
                        <View style={styles.inputContainer}>
                            <Text style={styles.label}>Disponibilidad</Text>
                            <View style={styles.pickerContainer}>
                                <Text style={styles.pickerPlaceholder}>Seleccionar disponibilidad</Text>
                            </View>
                            <View style={styles.radioGroup}>
                                <TouchableOpacity style={styles.radioOption}>
                                    <View style={styles.radio} />
                                    <Text style={styles.radioLabel}>Por agenda</Text>
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.radioOption}>
                                    <View style={styles.radio} />
                                    <Text style={styles.radioLabel}>En línea</Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* Términos y condiciones */}
                        <TouchableOpacity
                            style={styles.checkboxContainer}
                            onPress={() => setAcceptedTerms(!acceptedTerms)}
                        >
                            <View style={[styles.checkbox, acceptedTerms && styles.checkboxChecked]}>
                                {acceptedTerms && <Text style={styles.checkmark}>✓</Text>}
                            </View>
                            <Text style={styles.checkboxLabel}>
                                Acepto la política de Habeas Data y tratamiento de datos personales
                            </Text>
                        </TouchableOpacity>

                        {/* Botones */}
                        <View style={styles.buttonContainer}>
                            <TouchableOpacity
                                style={styles.registerButton}
                                activeOpacity={0.8}
                            >
                                <Text style={styles.registerButtonText}>Completar Registro</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.cancelButton}
                                activeOpacity={0.8}
                                onPress={() => router.back()}
                            >
                                <Text style={styles.cancelButtonText}>Cancelar</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </ScrollView>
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
    scrollContent: {
        paddingHorizontal: Spacing.lg,
        paddingBottom: Spacing.xl,
    },
    header: {
        paddingTop: Spacing.md,
        marginBottom: Spacing.lg,
    },
    backButton: {
        marginBottom: Spacing.md,
    },
    backButtonText: {
        fontSize: Typography.base,
        color: Colors.primary,
        fontWeight: '600',
    },
    title: {
        fontSize: Typography.xl2,
        fontWeight: '700',
        color: Colors.textDark,
        marginBottom: Spacing.xs,
    },
    subtitle: {
        fontSize: Typography.sm,
        color: Colors.textLight,
        lineHeight: 20,
    },
    form: {
        gap: Spacing.md,
    },
    inputContainer: {
        marginBottom: Spacing.xs,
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
        shadowRadius: 4,
        elevation: 2,
    },
    pickerContainer: {
        backgroundColor: Colors.white,
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.sm,
        borderRadius: Radius.md,
        borderWidth: 1,
        borderColor: Colors.white,
        shadowColor: Colors.textDark,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
        marginBottom: Spacing.xs,
    },
    pickerPlaceholder: {
        fontSize: Typography.base,
        color: Colors.textLight,
    },
    radioGroup: {
        flexDirection: 'row',
        gap: Spacing.lg,
        marginTop: Spacing.xs,
    },
    radioOption: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.xs,
    },
    radio: {
        width: 20,
        height: 20,
        borderRadius: 10,
        borderWidth: 2,
        borderColor: Colors.primary,
    },
    radioLabel: {
        fontSize: Typography.sm,
        color: Colors.textDark,
    },
    chipGroup: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: Spacing.xs,
        marginTop: Spacing.xs,
    },
    chip: {
        backgroundColor: Colors.white,
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.xs,
        borderRadius: Radius.full,
        borderWidth: 1,
        borderColor: Colors.primary,
    },
    chipText: {
        fontSize: Typography.xs,
        color: Colors.primary,
        fontWeight: '500',
    },
    checkboxContainer: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: Spacing.sm,
        marginTop: Spacing.md,
        marginBottom: Spacing.md,
    },
    checkbox: {
        width: 20,
        height: 20,
        borderRadius: 4,
        borderWidth: 2,
        borderColor: Colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 2,
    },
    checkboxChecked: {
        backgroundColor: Colors.primary,
    },
    checkmark: {
        color: Colors.white,
        fontSize: 14,
        fontWeight: '700',
    },
    checkboxLabel: {
        flex: 1,
        fontSize: Typography.sm,
        color: Colors.textDark,
        lineHeight: 20,
    },
    buttonContainer: {
        gap: Spacing.md,
        marginTop: Spacing.md,
    },
    registerButton: {
        backgroundColor: Colors.primary,
        paddingVertical: Spacing.md,
        borderRadius: Radius.lg,
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 6,
    },
    registerButtonText: {
        color: Colors.white,
        fontSize: Typography.base,
        fontWeight: '700',
        textAlign: 'center',
    },
    cancelButton: {
        backgroundColor: 'transparent',
        paddingVertical: Spacing.md,
        borderRadius: Radius.lg,
        borderWidth: 2,
        borderColor: Colors.textLight,
    },
    cancelButtonText: {
        color: Colors.textLight,
        fontSize: Typography.base,
        fontWeight: '600',
        textAlign: 'center',
    },
});