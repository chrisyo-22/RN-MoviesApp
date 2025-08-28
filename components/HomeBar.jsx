import { View, Text, StyleSheet, Dimensions, SafeAreaView } from "react-native";
import AreaCom from "./AreaCom";
import SearchCom from "./SearchCom";
const { width } = Dimensions.get("window");
export default function HomeBar(props) {
    const { navigation } = props;


    return (
        <View style={styles.headerStyle}>
            <AreaCom areaName="Tokyo" navigation={navigation}/>
            <SearchCom navigation={navigation} />
        </View>
    )
}

const styles = StyleSheet.create({

    headerStyle: {
        backgroundColor: "#fff",
        height: 100,
        width: width,
        paddingHorizontal: 25,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-end",
        // marginTop: 0,
        paddingBottom: 10,
    }
})