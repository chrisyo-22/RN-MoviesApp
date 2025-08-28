// Theatre Screen

import { View, Text, StyleSheet, Dimensions, ScrollView } from "react-native";

//import custom components
import AreaCom from "../components/AreaCom"
import TheatreItem from "../components/TheatreItem"
import LoadingCom from "../components/LoadingCom";
//import api
import { findAllTheatreApi } from "../api/Service"
import { useState, useEffect } from "react";

const { width, height } = Dimensions.get("window");

export default function TheatreScreen() {

    const [theatreData, setTheatreData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        findAllTheatreApi().then(res => {
            setTheatreData(res)
            setLoading(false);
        })
    }, [])


    return (
        <View style={loading ? { flex: 1, justifyContent: "center", alignItems: "center" } : {}}>
            {/* Top Area */}
            <View style={[styles.areaSelectContainer, loading ? { marginTop: 40 } : {}]}>
                {/* Left Area */}
                <View style={styles.areaLeft}>
                    <AreaCom areaName="Cities" />
                    <AreaCom areaName="Filter" />
                </View>
                {/* Right Area */}
                <View style={styles.areaRight}>
                    <AreaCom areaName="Sort" />
                </View>
            </View>
            {/* Bottom Area */}
            <View style={styles.theatreContainer}>
                {loading ? <LoadingCom /> : (
                    // Theatre List
                    <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
                        {
                            theatreData.map((item, index) => {
                                return <TheatreItem data={item} key={index} />
                            })
                        }
                    </ScrollView>
                )}
            </View>
        </View >
    )
}



const styles = StyleSheet.create({
    areaSelectContainer: {
        width: "100%",
        height: 40,
        // borderWidth: 1,
        backgroundColor: "#fff",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    areaLeft: {
        width: "40%",
        height: "100%",
        // borderWidth: 1,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-around"
    },
    areaRight: {
        width: "30%",
        height: "100%",
        // borderWidth: 1,
        justifyContent: "center",
    },
    theatreContainer: {
        padding: 10
    },
    scrollContainer: {
        // 40 为上方区域选的高度
        // 60 为 MoreHeader 的高度
        // 10 为容器的 padding
        // height: height - 40 - 60 - 10
        height: height - 150
    }
})
