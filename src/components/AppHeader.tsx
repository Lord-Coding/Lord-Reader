import { Feather } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useTheme, useThemeMode } from "@/hooks/use-theme";
import {
  default as Animated,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { StyleSheet, Text, View } from "react-native";
import { RipplePressable } from "./RipplePressable";

interface Props {
    searchVisible?: boolean;
    onSearchPress?: () => void;
} 

export default function AppHeader({
    searchVisible = false,
    onSearchPress,
} : Props) {
    const theme = useTheme();
    const { mode, toggleTheme } = useThemeMode();
    const iconScale = useSharedValue(1);
    const animatedIconStyle = useAnimatedStyle(() => ({
        transform: [{ scale: iconScale.get() }],
    }));

    const onThemePress = () => {
        toggleTheme();
        iconScale.set(
            withSequence(
                withTiming(0.7, { duration: 90 }),
                withSpring(1, { damping: 8, stiffness: 240 }),
            ),
        );
    };

    return (
        <View style={styles.container}>
            <View style={styles.brandRow}>
                <View style={styles.logo}>
                    <Image
                        accessibilityLabel="Logo de LordReader"
                        source={require("@/assets/images/logo.png")}
                        contentFit="contain"
                        style={styles.logoImage}
                    />
                </View>
                <View>
                    <Text style={[styles.brand, {color: theme.text}]}>LordReader</Text>
                </View>
            </View>
            <View style={styles.actions}>
                <RipplePressable
                    accessibilityRole="button"
                    accessibilityLabel={`Passer au thème ${mode === "dark" ? "clair" : "sombre"}`}
                    onPress={onThemePress}
                    style={styles.actionButton}
                >
                    <Animated.View style={animatedIconStyle}>
                        <Feather
                            name={mode === "dark" ? "sun" : "moon"}
                            color={theme.text}
                            size={22}
                        />
                    </Animated.View>
                </RipplePressable>
                <RipplePressable
                    accessibilityRole="button"
                    accessibilityLabel="Ajouter une oeuvre à la bibliothèque"
                    style={styles.actionButton}
                >
                    <Animated.View style={animatedIconStyle}>
                        <Feather
                            name="plus-circle"
                            color={theme.text}
                            size={22}
                        />
                    </Animated.View>
                </RipplePressable>
                <RipplePressable
                    accessibilityRole="button"
                    accessibilityLabel={searchVisible ? "Fermer la recherche" : "Ouvrir la recherche"}
                    onPress={onSearchPress}
                    style={styles.actionButton}
                >
                    <Feather name={searchVisible ? "x" : "search"} color={theme.text} size={22} />
                </RipplePressable>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        width: '100%',
        paddingTop: 8,
        paddingBottom: 12,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    brandRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 9
    },
    logo: {
        width: 50,
        height: 50,
        borderRadius: 13,
        alignItems: 'center',
        justifyContent: 'center'
    },
    logoImage: {
        width: 40,
        height: 40,
    },
    brand: {
        fontSize: 17,
        fontWeight: '900',
        letterSpacing: 1
    },
    subtitle: {
        fontSize: 12
    },
    actions: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8
    },
    actionButton: {
        padding: 8,
        borderRadius: 24
    },
})