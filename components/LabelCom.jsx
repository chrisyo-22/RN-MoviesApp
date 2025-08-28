//Search Screen Label Component

import { View, Text, StyleSheet, Pressable, Alert } from "react-native";
import AntDesign from '@expo/vector-icons/AntDesign';
import { useDispatch } from "react-redux";
import { clearAllHistory, clearOneHistory } from "../redux/slice";

export default function LabelCom(props) {
    const { data, title } = props;


    const dispatch = useDispatch();

    function clearAllHistoryHandle() {
        Alert.alert(
            "Warning",
            "Are you sure you want to delete all search records?",
            [{
                text: "Cancel"
            }, {
                text: "Confirm",
                onPress: () => dispatch(clearAllHistory())
            }]
        )
    }

    function clearOneHistoryHandle(item, index) {
        Alert.alert(
            "Warning",
            `Are you sure you want to delete ${item} search record?`,
            [{
                text: "Cancel"
            }, {
                text: "Confirm",
                onPress: () => dispatch(clearOneHistory(index))
            }]
        )
    }

    return (
        <View style={styles.container}>
            {/* Title Section */}
            <View style={styles.title}>
                <Text style={styles.titleTxt}>{title}</Text>
                {
                    title === "Search History" ? (
                        <Pressable
                            onPress={clearAllHistoryHandle}
                            style={styles.clearSearchHistory}>
                            <Text style={[styles.titleTxt, { marginRight: 5 }]}>Clear History</Text>
                            <AntDesign name="close-circle" size={14} color="black" />
                        </Pressable>
                    ) : null
                }
            </View>
            {/* Search Section */}
            <View style={styles.itemContainer}>
                {data.map((item, index) => {
                    return (
                        title === "Search History" ? (
                            <Pressable style={[styles.item, styles.historyItem]} key={index} onPress={() => clearOneHistoryHandle(item, index)}>
                                <Text style={[styles.itemTxt, { marginRight: 5 }]}>
                                    {item}
                                </Text>
                                <AntDesign name="close-circle" size={12} color="black" />
                            </Pressable>
                        ) : (
                            <View style={styles.item} key={index}>
                                <Text style={styles.itemTxt}>{item}</Text>
                            </View>
                        )
                    )
                })}
            </View>
        </View >
    )
}

const styles = StyleSheet.create({
    container: {
        // borderWidth: 1,
        margin: 10
    },
    title: {
        marginBottom: 15,
        // borderWidth: 1,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center"
    },
    titleTxt: {
        color: "#666",
    },
    clearSearchHistory: {
        height: "100%",
        flexDirection: "row",
        justifyContent: "center",
        alignItems: 'center',
        // borderWidth: 1,
    },
    itemContainer: {
        flexDirection: "row",
        flexWrap: "wrap"
    },
    historyItem: {
        flexDirection: "row",
        alignItems: "center"
    },
    item: {
        // borderWidth: 1,
        padding: 2,
        paddingLeft: 10,
        paddingRight: 10,
        marginRight: 10,
        marginBottom: 10,
        borderRadius: 15,
        backgroundColor: "#ccc"
    },
    itemTxt: {
        color: "#fff",
    }
})