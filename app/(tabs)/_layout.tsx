import { Tabs } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { View, StyleSheet, Platform } from 'react-native';
import { colors } from '@/src/constants/colors';
import { borders } from '@/src/constants/borders';
import { fontFamilies } from '@/src/constants/typography';
import { MessageCircleIcon, CompassIcon, CalendarIcon, MapPinIcon, UsersIcon } from '@/src/components/ui/tab-icons';

type IconRenderer = (props: { size?: number; color?: string; strokeWidth?: number }) => React.JSX.Element;

const TabIcon = ({ Icon, focused }: { Icon: IconRenderer; focused: boolean }) => (
  <View style={styles.iconContainer}>
    <Icon
      size={22}
      color={focused ? colors.tomato : colors.cream + '40'}
      strokeWidth={focused ? 2.5 : 1.5}
    />
    {focused && <View style={styles.activeDot} />}
  </View>
);

export default function TabLayout() {
  const { t } = useTranslation();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: colors.tomato,
        tabBarInactiveTintColor: colors.cream + '40',
        tabBarLabelStyle: styles.tabLabel,
      }}>
      <Tabs.Screen
        name="ask"
        options={{
          title: 'TIA',
          tabBarIcon: ({ focused }) => <TabIcon Icon={MessageCircleIcon} focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="index"
        options={{
          title: t('tabs.home'),
          tabBarIcon: ({ focused }) => <TabIcon Icon={CompassIcon} focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="events"
        options={{
          title: t('tabs.events'),
          tabBarIcon: ({ focused }) => <TabIcon Icon={CalendarIcon} focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="map"
        options={{
          title: t('tabs.map'),
          tabBarIcon: ({ focused }) => <TabIcon Icon={MapPinIcon} focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="locals"
        options={{
          title: t('tabs.locals') ?? 'Locals',
          tabBarIcon: ({ focused }) => <TabIcon Icon={UsersIcon} focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="saved"
        options={{ href: null }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.ink,
    borderTopWidth: borders.width,
    borderTopColor: colors.ink,
    height: Platform.OS === 'ios' ? 88 : 70,
    paddingTop: 8,
    paddingBottom: Platform.OS === 'ios' ? 24 : 8,
  },
  tabLabel: {
    fontFamily: fontFamilies.label,
    fontSize: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    height: 28,
  },
  activeDot: {
    position: 'absolute',
    bottom: -4,
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: colors.marigold,
  },
});
