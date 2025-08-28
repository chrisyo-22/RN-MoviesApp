//More movies header

import { View, Text, StyleSheet, Pressable, Image, Dimensions } from "react-native";

//import custom components
import AreaCom from "./AreaCom";

const { width } = Dimensions.get("window");

export default function MoreHeader(props) {
    const { type, navigation } = props;

    function goToMovie(){
        navigation.push("More");
    }
    function goToTheatre(){
        navigation.push("Theatre");
    }

    return (
        <View style={styles.headerStyle}>
            {/* Left part */}
            <AreaCom areaName="Toronto" />
            {/* Middle part */}
            <View style={styles.btnContainer}>
                {/* Either Movie or Theatre */}
                <Pressable style={[styles.btn, type === "moreMovie" ? styles.movieBtnSelected : ""]} onPress={goToMovie}>
                    <Text style={[styles.btnTxt, type === "moreMovie" ? styles.movieBtnTxtSelected : styles.movieBtnTxt]}>Movie</Text>
                </Pressable>
                <Pressable style={[styles.btn, type === "theatre" ? styles.theatreBtnSelected : ""]} onPress={goToTheatre}>
                    <Text style={[styles.btnTxt, type === "theatre" ? styles.theatreTxtSelected : styles.theatreTxt]}>Theatre</Text>
                </Pressable>
            </View>

            {/* Right part */}
            <Pressable>
                <Image source={require("../assets/icon_search.png")} style={styles.iconStyle} />
            </Pressable>
        </View>
    )
}

const styles = StyleSheet.create({
    headerStyle: {
        width: width,
        height: 60,
        paddingHorizontal: 20,
        flexDirection: 'row',
        justifyContent: "space-between",
        alignItems: "flex-end",
        marginTop: 20,
        marginBottom: 15,
        // borderWidth: 1,
    },
    searchBar: {
        height: 38,
        borderRadius: 3,
    },
    iconStyle: {
        width: 16,
        height: 16,
        marginBottom: 8,
    },
    btnContainer: {
        width: 140,
        height: 30,
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderRadius: 5,
        borderColor: "#41bd55",
        marginLeft: -25
    },
    btn: {
        width: 70,
        height: 30,
        justifyContent: "center"
    },
    btnTxt: {
        textAlign: 'center',
        fontWeight: '900'
    },
    movieBtnSelected: {
        borderRightWidth: 1,
        borderRightColor: "#41bd55",
        backgroundColor: "#41bd55",
        borderTopLeftRadius: 5,
        borderBottomLeftRadius: 5
    },
    movieBtnTxtSelected: {
        color: "#fff"
    },
    theatreTxt: {
        color: "#41bd55",
    },
    theatreBtnSelected: {
        backgroundColor: "#41bd55",
        borderTopRightRadius: 5,
        borderBottomRightRadius: 5
    },
    theatreTxtSelected: {
        color: "#fff",
    },
    movieBtnTxt: {
        color: "#41bd55",
    }
});
