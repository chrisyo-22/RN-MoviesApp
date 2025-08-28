import { Pressable, Text, StyleSheet, Image } from "react-native";
export default function AreaCom(props) {

    const {areaName, navigation} = props;

    function pressHandle(){
        navigation.navigate("CitySelectScreen")
    }

    return (
        <Pressable style={styles.action} onPress={pressHandle}>
            <Text style={styles.cityText}>{areaName}</Text>
            <Image source={require("../assets/arrow_down.png")} style={styles.cityArrow} />
        </Pressable>
    )
}

const styles = StyleSheet.create({
    cityText: {
        fontSize: 16,
        justifyContent: "center",
        marginLeft: 10,
    },
    cityArrow: {
        width: 8,
        height: 6,
        marginLeft: 3,
        justifyContent: "center",
    },
    action: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        height: 38,
    }
})