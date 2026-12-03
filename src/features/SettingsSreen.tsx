import { useTheme } from '@/hooks/use-theme'
import { View, Text, StyleSheet } from 'react-native'
import { ScreenContainer } from 'react-native-screens'


export default function SettingsSreen() {
    const theme = useTheme()
    
    return (
        <ScreenContainer>
            <View style={{justifyContent: 'center', alignItems: 'center'}}>
                <Text style={{fontSize: 20, fontWeight: '800'}}>SettingsSreen</Text>
            </View>
        </ScreenContainer>
    )
}

const styles = StyleSheet.create({})