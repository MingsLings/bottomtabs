import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import styles from "./styles";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons as Icon} from "@expo/vector-icons";
import Home from "./screens/Home";
import Explorar from "./screens/Explorar";
import Favoritos from "./screens/Favoritos";
import MeuPerfil from "./screens/MeuPerfil";

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator screenOptions={{
        tabBarActiveTintColor: "#b00b69",
        tabBarInactiveTintColor: "#5c183e",
        tabBarActiveBackgroundColor: "#e77ab8",
        tabBarInactiveBackgroundColor: "#885170",
        tabBarLabelStyle: {
          fontSize: 14,
          fontWeight: '900',
        },
        tabBarStyle: {
          height: 60,
          paddingBottom: 5,
        },
      }}>
        <Tab.Screen name="Se Mata" component={Home} options={{tabBarIcon: ({color, size}) => <Icon name="home" color={color} size={size} />}}/>
        <Tab.Screen name="IamSteve" component={Explorar} options={{tabBarIcon: ({color, size}) => <Icon name="sunny" color={color} size={size} />}}/>
        <Tab.Screen name="Dicas Legais" component={Favoritos} options={{tabBarIcon: ({color, size}) => <Icon name="heart" color={color} size={size} />}}/>
        <Tab.Screen name="Quando Você" component={MeuPerfil} options={{tabBarIcon: ({color, size}) => <Icon name="person" color={color} size={size} />, tabBarBadge: 3, tabBarBadgeStyle: { backgroundColor: '#1a848b', color: '#ffffff' }}}/>
      </Tab.Navigator>
      <StatusBar style="auto" />
    </NavigationContainer>
  );
}

