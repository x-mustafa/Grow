import { Tabs } from 'expo-router';
import { StyleSheet } from 'react-native';
import GlowIcon from '../../components/GlowIcon';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: '#fff',
        tabBarInactiveTintColor: '#666',
        tabBarShowLabel: true,
        tabBarLabelStyle: styles.tabLabel,
      }}
    >
      <Tabs.Screen
        name="feed"
        options={{
          title: 'Feed',
          tabBarIcon: ({ focused }) => (
            <GlowIcon
              name={focused ? 'compass' : 'compass-outline'}
              size={24}
              color={focused ? '#fff' : '#666'}
              isActive={focused}
              glowColor="#667eea"
            />
          ),
        }}
      />
      <Tabs.Screen
        name="saved"
        options={{
          title: 'Saved',
          tabBarIcon: ({ focused }) => (
            <GlowIcon
              name={focused ? 'bookmark' : 'bookmark-outline'}
              size={24}
              color={focused ? '#fff' : '#666'}
              isActive={focused}
              glowColor="#ffa502"
            />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ focused }) => (
            <GlowIcon
              name={focused ? 'person' : 'person-outline'}
              size={24}
              color={focused ? '#fff' : '#666'}
              isActive={focused}
              glowColor="#764ba2"
            />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#0a0a0a',
    borderTopColor: '#1a1a1a',
    borderTopWidth: 1,
    height: 85,
    paddingTop: 8,
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '500',
    marginTop: 4,
  },
});
