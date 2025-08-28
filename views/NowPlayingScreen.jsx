// Now Playing Screen


import { View, Text, StyleSheet } from "react-native";
import MoreMovie
 from "../components/MoreMovie";
export default function NowPlayingScreen({ navigation }) {
    return (
        <MoreMovie type="nowPlaying" navigation={navigation} />
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
});