import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { Dimensions } from 'react-native';

export default function TabsLayout() {
  const { height: screenHeight } = Dimensions.get('window');
  
  // Dynamic bottom padding based on screen size to account for home indicator
  const bottomPadding = screenHeight > 800 ? 20 : 12;

  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,
        tabBarActiveTintColor: '#39FF14',
        tabBarInactiveTintColor: '#8A8A8A',
        tabBarHideOnKeyboard: false,
        tabBarStyle: {
          position: 'absolute',
          left: 20,
          right: 20,
          bottom: bottomPadding,
          height: 64,
          borderRadius: 34,
          backgroundColor: '#1A1A1A',
          borderTopWidth: 0,
          borderWidth: 1,
          borderColor: '#2E2E2E',
          paddingBottom: 0,
          paddingTop: 0,
          elevation: 18,
          shadowColor: '#000',
          shadowOpacity: 0.55,
          shadowRadius: 22,
          shadowOffset: {
            width: 0,
            height: 14,
          },
        },
        tabBarItemStyle: {
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          paddingVertical: 0,
        },
        tabBarIcon: ({ color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = 'home-outline';

          if (route.name === 'index') {
            iconName = 'grid-outline';
          } else if (route.name === 'workout') {
            iconName = 'barbell-outline';
          } else if (route.name === 'diet') {
            iconName = 'restaurant-outline';
          } else if (route.name === 'profile') {
            iconName = 'stats-chart-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="workout" options={{ title: 'Workout' }} />
      <Tabs.Screen name="diet" options={{ title: 'Diet' }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
    </Tabs>
  );
}
