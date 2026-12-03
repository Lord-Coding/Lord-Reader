import { Ionicons } from '@expo/vector-icons';

type TabIconProps = {
  color: string;
  focused: boolean;
};

export const icon = {
  index: ({ color, focused }: TabIconProps) => (
    <Ionicons name={focused ? 'home' : 'home-outline'} size={22} color={color} />
  ),
  rays: ({ color, focused }: TabIconProps) => (
    <Ionicons name={focused ? 'library' : 'library-outline'} size={22} color={color} />
  ),
  favorites: ({ color, focused }: TabIconProps) => (
    <Ionicons name={focused ? 'compass' : 'compass-outline'} size={22} color={color} />
  ),
  profile: ({ color, focused }: TabIconProps) => (
    <Ionicons name={focused ? 'settings' : 'settings-outline'} size={22} color={color} />
  ),
};
