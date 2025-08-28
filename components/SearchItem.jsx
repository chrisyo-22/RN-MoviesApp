import { View, Text, StyleSheet, Image,Pressable } from "react-native"

export default function MovieSearchItem(props) {
    const { item, navigation } = props

    function pressHandle(){
        navigation.navigate("MovieDetail", {
            movieId : item.id
        })
    }

    return (
        <Pressable style={styles.container} onPress={pressHandle}>
            {/* Left part */}
            <View style={styles.imgContainer}>
                <Image
                    source={{
                        uri: item.movieImg
                    }}
                    style={styles.imgStyle}
                />
            </View>
            {/* Right part */}
            <View style={styles.movieInfoContainer}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.score}>
                    {item.average == 0 ? "N/A" : item.average}
                </Text>
                <Text style={styles.commonStyle}>
                    Release date: {item.year}
                </Text>
                <Text style={styles.commonStyle}>
                    Director: {item.directors}
                </Text>
                <Text style={styles.commonStyle}>
                    Casts: {item.casts.length > 14 ? item.casts.slice(0, 14) + "..." : item.casts}
                </Text>
            </View>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    container: {
        borderBottomWidth: 1,
        flexDirection: 'row',
        height: 120,
        marginBottom: 15,
        paddingBottom: 10,
        borderColor: "#bbb"
    },
    imgContainer: {
        width: "30%",
        height: "100%",
        // borderWidth: 1,
    },
    imgStyle: {
        width: 100,
        height: "100%",
        resizeMode: 'contain'
    },
    movieInfoContainer: {
        width: "70%",
        height: "100%",
        // borderWidth: 1,
    },
    title: {
        fontSize: 18,
        fontWeight: "900",
        marginBottom: 5
    },
    score: {
        fontSize: 14,
    },
    commonStyle: {
        fontSize: 12,
        marginTop: 4,
        color: "#555"
    },
})
