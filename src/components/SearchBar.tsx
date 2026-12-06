import { useTheme } from '@/hooks/use-theme';
import { Ionicons } from '@expo/vector-icons';
import { View, TextInput, StyleSheet, Pressable } from 'react-native'

export default function SearchBar(
    {placeholder = 'Rechercher un produit...', value, onChangeText, onClose} :
    {
        placeholder?: string;
        value?: string;
        onChangeText?: (text: string) => void;
        onClose?: () => void;
    }
) {
    const theme = useTheme()

    return (
        <View style={[styles.container, {backgroundColor: theme.secondary, borderColor: theme.border}]}>
            <Ionicons name='search' size={20} color={theme.textSecondary} />
            <TextInput
                accessibilityLabel="Rechercher par titre, auteur ou format"
                placeholder={placeholder}
                placeholderTextColor={theme.textSecondary}
                style={[styles.input, {color: theme.text}]}
                value={value}
                onChangeText={onChangeText}
                returnKeyType="search"
                autoCapitalize="none"
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: StyleSheet.hairlineWidth,
        borderRadius: 14,
        paddingHorizontal: 14,
        marginVertical: 12,
        height: 48,
        gap: 10
    },
    input: {
        flex: 1,
        fontSize: 14
    }
})