import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { Colors, Layout } from "@/src/constants";

export default function TabLayout(){
    return(
        <Tabs
            screenOptions={{
                headerStyle:{
                    backgroundColor:Colors.background
                },
                headerTintColor:Colors.primary,
                tabBarStyle:{
                    backgroundColor:Colors.surface,
                    borderTopColor:Colors.border
                },
                tabBarActiveTintColor:Colors.primary,
                tabBarInactiveTintColor:Colors.textMuted,
                tabBarLabelStyle:{
                    fontSize:12
                }
            }}
        >
            {/* Home Screen */}
            <Tabs.Screen
                name="index"
                options={{
                    title:'Home',
                    tabBarIcon: ({color,size}) => (
                        <Ionicons name="home" size={size ?? Layout.iconSize} color={color} />
                    )
                }}
            />
            {/* Workouts Screen */}
            <Tabs.Screen
                name="workouts"
                options={{
                    title:'Workouts',
                    tabBarIcon: ({color,size}) => (
                        <Ionicons
                            name="barbell"
                            size={size ?? Layout.iconSize}
                            color={color}
                        />
                    )
                }}
            />
            {/* Progress */}
            <Tabs.Screen
                name="progress"
                options={{
                    title:"Progress",
                    tabBarIcon: ({color,size}) => (
                        <Ionicons
                            name="stats-chart"
                            size={size ?? Layout.iconSize}
                            color={color}
                        />
                    )
                }}
            />
            {/* Profile */}
            <Tabs.Screen
                name="profile"
                options={{
                    title:'Profile',
                    tabBarIcon: ({color,size}) => (
                        <Ionicons
                            name="person"
                            size={size ?? Layout.iconSize}
                            color={color}
                        />
                    )
                }}
            />
        </Tabs>
    )
}