// Search Bar Component

import { View, Text, StyleSheet, TextInput, Image, Dimensions, Pressable, Keyboard } from "react-native";
import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { updateSearchContent } from "../redux/slice";
const { width } = Dimensions.get("window");



export default function SearchBar({ navigation }) {

    const [userInput, setUserInput] = useState("");
    const dispatch = useDispatch();

    useEffect(() => {
        const hideSubscription = Keyboard.addListener('keyboardDidHide', () => {
            dispatch(updateSearchContent(userInput));
        });
        return () => {
            hideSubscription.remove();
        }
    }, [userInput])

    function pressHandle() {
        // setUserInput("");
        // dispatch(updateSearchContent(""));
        navigation.goBack();
    }

    return (
        <View style={styles.headerStyle}>
            <TextInput
                style={styles.searchBar}
                placeholder="Search for Movies, Theatre, etc."
                value={userInput}
                onChangeText={setUserInput}
                enterKeyHint="search"
            />

            <Pressable onPress={pressHandle}>
                <Text style={styles.cancelBtnTxt}>Cancel</Text>
            </Pressable>

        </View>
    )
}

const styles = StyleSheet.create({
    headerStyle: {
        backgroundColor: "#ffffff",
        height: 100,
        width: width,
        paddingHorizontal: 25,
        flexDirection: 'row',
        // borderWidth: 1,
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 20,
    },
    cancelBtnTxt: {
        fontSize: 16,
    },
    searchBar: {
        width: width * 0.7,
        height: 38,
        borderRadius: 3,
        marginLeft: 10,
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center',
        backgroundColor: '#F2F2F2',
        alignSelf: 'center',
        paddingLeft: 10,
    },
});
