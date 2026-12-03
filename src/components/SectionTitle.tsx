import { View, Text, StyleSheet } from 'react-native'
import { useTheme } from '@/hooks/use-theme';
import { RipplePressable } from '@/components/RipplePressable'

export default function SectionTitle({title, action, onPress} : {
    title: string;
    action?: string;
    onPress?: () => void;
}) {
    const theme = useTheme()

    return (
        <View style={styles.row}>
            <Text style={[styles.title, {color: theme.text}]}>{title}</Text>
            {action ? 
                <RipplePressable onPress={onPress} style={styles.actionButton}>
                    <Text style={[styles.action, {color: theme.primary}]}>{action}</Text>
                </RipplePressable>
            : null}
        </View>
    )
}

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 12
    },
    title: {
        fontSize: 16,
        fontWeight: '800'
    },
    action: {
        fontSize: 12,
        fontWeight: '700'
    },
    actionButton: {
        paddingHorizontal: 5,
        paddingVertical: 6,
    }
})