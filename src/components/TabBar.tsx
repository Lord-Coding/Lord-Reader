import { icon } from '@/constants/icon';
import { useTheme } from '@/hooks/use-theme';
import type { BottomTabBarProps } from 'expo-router/js-tabs';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import TabBarButton from './TabBarButton';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';

export default function TabBar({
  state,
  descriptors,
  emitter,
  navigateToTab,
}: BottomTabBarProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <>
        <Svg
        pointerEvents="none"
        style={styles.gradient}
        viewBox="0 0 100 180"
        preserveAspectRatio="none"
      >
        <Defs>
          <LinearGradient id="tabBarFade" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0.5" stopColor={theme.background} stopOpacity="0" />
            <Stop offset="0.6" stopColor={theme.background} stopOpacity="1" />
            <Stop offset="2" stopColor={theme.background} stopOpacity="1" />
          </LinearGradient>
        </Defs>
        <Rect width="100" height="180" fill="url(#tabBarFade)" />
      </Svg>
        <View
            style={[
                styles.tabBar,
                {
                    backgroundColor: theme.tabBar,
                    borderColor: theme.border,
                    borderWidth: 1,
                    bottom: Math.max(insets.bottom, 12) + 8,
                    shadowColor: theme.text,
                },
            ]}
        >
        {state.routes.map((route, index) => {
            const { options } = descriptors[route.key];
            const isFocused = state.index === index;

            if (!isTabIconRoute(route.name)) {
                throw new Error(`Missing tab icon for route "${route.name}".`);
            }

            const fallbackLabel = options.title ?? route.name;
            const labelColor = isFocused ? theme.white : theme.inactive;
            const label =
                typeof options.tabBarLabel === 'function'
                    ? options.tabBarLabel({
                        focused: isFocused,
                        color: labelColor,
                        position: options.tabBarLabelPosition ?? 'below-icon',
                        children: fallbackLabel,
                    })
                    : options.tabBarLabel ?? fallbackLabel;

            const onPress = () => {
                const event = emitter.emit({
                    type: 'tabPress',
                    target: route.key,
                    canPreventDefault: true,
                });

                if (!isFocused && !event.defaultPrevented) {
                    navigateToTab(route.key);
                }
            };

            const onLongPress = () => {
                emitter.emit({
                    type: 'tabLongPress',
                    target: route.key,
                });
            };

            return (
                <TabBarButton
                    key={route.key}
                    onPress={onPress}
                    onLongPress={onLongPress}
                    isFocused={isFocused}
                    icon={icon[route.name]({
                        color: isFocused ? theme.white : theme.inactive,
                        focused: isFocused,
                    })}
                    label={label}
                    showLabel={options.tabBarShowLabel !== false}
                    accessibilityLabel={
                        options.tabBarAccessibilityLabel ?? fallbackLabel
                    }
                    testID={options.tabBarButtonTestID}
                />
            );
        })}
        </View>
    </>
  );
}

function isTabIconRoute(routeName: string): routeName is keyof typeof icon {
  return Object.prototype.hasOwnProperty.call(icon, routeName);
}

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    left: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 6,
    borderRadius: 32,
    // shadowOffset: { width: 0, height: 6 },
    // shadowRadius: 14,
    // shadowOpacity: 0.18,
    // elevation: 10,
  },
  gradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 180,
  }
});
