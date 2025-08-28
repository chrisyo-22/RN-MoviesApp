import { Pressable, Text, StyleSheet, Image, Dimensions } from "react-native";
const { width } = Dimensions.get("window");
export default function SearchCom(props) {
    const { navigation } = props;

    function handleSearch() {
        navigation.navigate("Search");
    }


    return (
        <Pressable style={styles.searchBar} onPress={handleSearch}>
            <Image source={require("../assets/icon_search.png")} style={styles.iconStyle} />
            <Text style={styles.searchTxt}>Search Movie, Theatre, City, etc.</Text>
        </Pressable>
    )
}

const styles = StyleSheet.create({
    searchBar: {
        width: width * 0.7,
        height: 38,
        borderRadius: 3,
        marginLeft: 10,
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center',
        backgroundColor: '#F2F2F2',
        paddingLeft: 10,
    },
    iconStyle: {
        width: 18,
        height: 18,
    },
    searchTxt: {
        fontSize: 13,
        color: "#666",
        marginLeft: 5
    },
})