import TabBar from "@/components/TabBar"
import { Tabs } from "expo-router"

export default function TabsLayout() {
    return (
        <Tabs tabBar={(props) => <TabBar {...props} />}>
            <Tabs.Screen 
                name="index"
                options={{title: "Acceuil", headerShown: false}}
            />
            <Tabs.Screen 
                name="library"
                options={{title: "Bibliothèque", headerShown: false}}
            />
            <Tabs.Screen 
                name="explorer"
                options={{title: "Découvrir", headerShown: false}}
            />
            <Tabs.Screen 
                name="settings"
                options={{title: "Paramètres", headerShown: false}}
            />
        </Tabs>
    )
}