// Import navigation
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { SafeAreaProvider } from 'react-native-safe-area-context';


// Import other screen
import HomeScreen from "./views/HomeScreen";
import MovieDetailScreen from "./views/MovieDetailScreen";
import NowPlayingScreen from "./views/NowPlayingScreen";
import UpcomingScreen from "./views/UpcomingScreen";
import TheatreScreen from "./views/TheatreScreen";
import SearchScreen from "./views/SearchScreen";
import CitySelectScreen from "./views/CitySelectScreen";


//Import components
import HomeBar from "./components/HomeBar";
import MoreHeader from "./components/MoreHeader";
import SearchBar from "./components/SearchBar";

//import store
import store from "./redux/store"
import { Provider } from "react-redux";



//create a stack navigation
const Stack = createNativeStackNavigator();

//create top navigation
const topTab = createMaterialTopTabNavigator();


export default function App() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <NavigationContainer>
          <Stack.Navigator>
            {/* Here configure each page screen */}
            <Stack.Screen
              name="Home"
              component={HomeScreen}
              options={{
                header: ({ navigation }) => <HomeBar navigation={navigation} />
              }} />
            <Stack.Screen
              name="MovieDetail"
              component={MovieDetailScreen}
              options={{
                title: "Movie Detail",
                headerTitleAlign: "center"
              }} />

            {/* More Movies */}
            <Stack.Screen
              name="More"
              // component={MoreHeader}
              options={{
                header: ({ navigation }) => (<MoreHeader type="moreMovie" navigation={navigation} />),
                animation: "fade"
              }}>
              {
                () => (
                  <topTab.Navigator>
                    <topTab.Screen name="Now Playing" component={NowPlayingScreen}>
                    </topTab.Screen>
                    <topTab.Screen name="Up Coming" component={UpcomingScreen}>
                    </topTab.Screen>
                  </topTab.Navigator>
                )
              }
            </Stack.Screen>

            {/* Theatre */}
            <Stack.Screen
              name="Theatre"
              component={TheatreScreen}
              options={{
                header: ({ navigation }) => (<MoreHeader type="theatre" navigation={navigation} />),
                animation: "fade"
              }}
            />
            {/* Search Screen */}
            {/* Theatre */}
            <Stack.Screen
              name="Search"
              component={SearchScreen}
              options={{
                header: ({ navigation }) => <SearchBar navigation={navigation} />,
                animation: "none"
              }}
            />
            {/* City Selection */}
            <Stack.Screen
              name="CitySelectScreen"
              component={CitySelectScreen}
              options={{
                title: "Movie Detail",
                headerTitleAlign: "center"
              }}
            />

          </Stack.Navigator>
        </NavigationContainer>
      </SafeAreaProvider>
    </Provider>

  )
}

