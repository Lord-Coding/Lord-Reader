import {
  Pressable as NativePressable,
  Platform,
  StyleSheet,
  useColorScheme,
  View,
} from "react-native";
import type { ComponentProps } from "react";
import type { StyleProp, ViewStyle } from "react-native";

type Props = ComponentProps<typeof NativePressable>;

export function RipplePressable({ style, ...props }: Props) {
  const colorScheme = useColorScheme();
  const rippleColor =
    colorScheme === "dark"
      ? "rgba(255, 255, 255, 0.28)"
      : "rgba(0, 0, 0, 0.14)";

  if (Platform.OS === "android") {
    const initialStyle = resolveStyle(style, false);
    const { maskStyle } = splitAndroidStyle(initialStyle);

    return (
      <View collapsable={false} style={[styles.mask, maskStyle]}>
        <NativePressable
          {...props}
          android_ripple={{
            color: rippleColor,
            borderless: false,
            foreground: true,
            radius: 99,
          }}
          style={(state) =>
            splitAndroidStyle(
              typeof style === "function" ? style(state) : style,
            ).pressableStyle
          }
        />
      </View>
    );
  }

  return (
    <NativePressable
      {...props}
      android_ripple={{
        color: rippleColor,
        borderless: false,
      }}
      style={(state) => [
        styles.base,
        typeof style === "function" ? style(state) : style,
        Platform.OS !== "android" && state.pressed && styles.pressed,
      ]}
    />
  );
}

function resolveStyle(
  style: Props["style"],
  pressed: boolean,
): StyleProp<ViewStyle> {
  return typeof style === "function"
    ? style({ pressed })
    : style;
}

function splitAndroidStyle(style: StyleProp<ViewStyle>) {
  const {
    position,
    top,
    right,
    bottom,
    left,
    start,
    end,
    width,
    height,
    minWidth,
    maxWidth,
    minHeight,
    maxHeight,
    flex,
    flexGrow,
    flexShrink,
    flexBasis,
    alignSelf,
    margin,
    marginTop,
    marginRight,
    marginBottom,
    marginLeft,
    marginHorizontal,
    marginVertical,
    marginStart,
    marginEnd,
    zIndex,
    aspectRatio,
    borderRadius,
    ...pressableStyle
  } = StyleSheet.flatten(style) ?? {};

  const maskStyle: ViewStyle = {
    position,
    top,
    right,
    bottom,
    left,
    start,
    end,
    width,
    height,
    minWidth,
    maxWidth,
    minHeight,
    maxHeight,
    flex,
    flexGrow,
    flexShrink,
    flexBasis,
    alignSelf,
    margin,
    marginTop,
    marginRight,
    marginBottom,
    marginLeft,
    marginHorizontal,
    marginVertical,
    marginStart,
    marginEnd,
    zIndex,
    aspectRatio,
    borderRadius: borderRadius ?? 99,
  };

  return {
    maskStyle,
    pressableStyle: {
      ...pressableStyle,
      flex: 1,
    } satisfies ViewStyle,
  };
}

const styles = StyleSheet.create({
  mask: {
    overflow: "hidden",
    borderRadius: 99,
  },
  base: {
    overflow: "hidden",
    borderRadius: 99,
  },
  pressed: {
    opacity: 0.72,
  },
});
