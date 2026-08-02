import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import ActiveTimersScreen from "./screens/ActiveTimersScreen";
import ManageProjectsScreen from "./screens/ManageProjectsScreen";


const Tab = createBottomTabNavigator()

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Active Timers"
          component={ActiveTimersScreen} />
        <Tab.Screen name="Manage Projects"
          component={ManageProjectsScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  )
}