import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';
import { StyleSheet, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import AppHeader from '@/components/app-header';
import { Colors } from '@/constants/theme';
import { useGame } from '@/context/game';

function tabIcon(name) {
  return function TabIcon({ color, size }) {
    return <Ionicons name={name} size={size} color={color} />;
  };
}

export default function TabsLayout() {
  const { tasks } = useGame();
  const insets = useSafeAreaInsets();
  const completed = tasks.filter((task) => task.completed).length;

  return (
    <Tabs
      screenOptions={{
        header: (props) => <AppHeader {...props} />,
        tabBarActiveTintColor: Colors.blue,
        tabBarInactiveTintColor: Colors.muted,
        tabBarStyle: {
          backgroundColor: Colors.card,
          borderTopColor: Colors.border,
          height: 76 + insets.bottom,
          paddingTop: 8,
          paddingBottom: 10,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Клікер',
          tabBarIcon: tabIcon('radio-button-on'),
        }}
      />
      <Tabs.Screen
        name="tasks"
        options={{
          title: 'Завдання',
          tabBarBadge: `${completed}/${tasks.length}`,
          tabBarBadgeStyle: { backgroundColor: Colors.blue, color: '#fff', fontSize: 10 },
          tabBarIcon: tabIcon('checkmark-done-circle'),
          headerRight: () => <Text style={styles.counter}>{completed} / {tasks.length}</Text>,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Налаштування',
          tabBarIcon: tabIcon('settings-sharp'),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  counter: { fontSize: 13, fontWeight: '700', color: Colors.blue },
});
