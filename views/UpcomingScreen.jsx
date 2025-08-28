import { View, Text, StyleSheet } from "react-native";
import MoreMovie from "../components/MoreMovie";
export default function UpcomingScreen({ navigation }) {
    return (
        <MoreMovie type="upcoming" navigation={navigation} />
    )
}

const styles = StyleSheet.create({

});