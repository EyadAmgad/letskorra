import { Drawer } from 'expo-router/drawer';

import { SideMenu } from '@/features/menu';
import { useTheme } from '@/theme/use-theme';

export default function DrawerLayout() {
  const theme = useTheme();

  // The side (left, or right in Arabic) follows the layout direction automatically.
  return (
    <Drawer
      drawerContent={(props) => <SideMenu onClose={() => props.navigation.closeDrawer()} />}
      screenOptions={{ headerShown: false, drawerStyle: { width: 290, backgroundColor: theme.background } }}>
      <Drawer.Screen name="(tabs)" />
    </Drawer>
  );
}
