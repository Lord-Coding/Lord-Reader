import ScreenContainer from "@/components/ScreenContainer";
import { Text, View } from "react-native";

export default function ExplorerScreen() {
    return (
        <ScreenContainer>
            <View style={{justifyContent: 'center', alignItems: 'center'}}>
                <Text style={{fontSize: 20, fontWeight: '800'}}>ExplorerScreen</Text>
            </View>
        </ScreenContainer>

    )
}