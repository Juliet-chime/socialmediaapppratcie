import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Home from "./screens/private/home/Home";
import { routes } from "./routes";
import Profile from "./screens/private/profile/Profile";
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import Photos from "./screens/private/profile/Photos";
import Videos from "./screens/private/profile/Videos";
import Saved from "./screens/private/profile/Saved";
import { Text } from "react-native";
import TabLabel from "./component/common/TabLabel";

const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();
const ProfileTab = createMaterialTopTabNavigator();

function MyDrawer() {
  return (
    <Drawer.Navigator screenOptions={{ headerShown: false }}>
      <Drawer.Screen name={routes.Home} component={Home} />
      <Drawer.Screen name={routes.Profile} component={Profile} />
    </Drawer.Navigator>
  );
}

export function MyProfileTabs() {
  return (
    <ProfileTab.Navigator screenOptions={{
      tabBarStyle: { backgroundColor: 'transparent' }, tabBarIndicatorStyle: { backgroundColor: 'transparent' }, tabBarLabel: ({ focused, color, children }) => (
        <TabLabel focused={focused}>
          {children}
        </TabLabel>
      )
    }}>
      <ProfileTab.Screen name="Photos" component={Photos} />
      <ProfileTab.Screen name="Videos" component={Videos} />
      <ProfileTab.Screen name="Saved" component={Saved} />
    </ProfileTab.Navigator>
  );
}


export function RootStack() {
  return (
    <Stack.Navigator initialRouteName={'Drawer'} screenOptions={{ headerShown: false }}>
      <Stack.Screen name={'Drawer'} component={MyDrawer} />
      {/* <Stack.Screen name={routes.Profile} component={Profile} /> */}
    </Stack.Navigator>
  );
}