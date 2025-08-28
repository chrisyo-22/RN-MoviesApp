import { View, Text, StyleSheet, Image, Pressable } from "react-native";

export default function MovieItem(props) {
    const { movie, navigation } = props;
    function pressHandle(movieId) {
        // console.log(movie.title);
        navigation.navigate("MovieDetail", { movieId: movie.id });
    }

    return (
        <Pressable style={[styles.container, props.style]} onPress={() => pressHandle(movie.id)}>
            {/* Image section */}
            <View style={styles.imageContainer}>
                <Image source={{ uri: movie.movieImg }} style={styles.movieImage} />
            </View>
            {/* Title section */}
            <View style={styles.titleContainer}>
                <Text style={styles.title}>{movie.title.length > 6 ? movie.title.slice(0, 6) + "..." : movie.title}</Text>
            </View>
            {/* Ratings section */}
            <View style={styles.scoreContainer}>
                {movie.average == 0 ? (
                    <Text style={styles.rate}>N/A</Text>
                ) : (
                    <Text style={styles.rate}> Ratings: <Text style={styles.score}>{movie.average}</Text></Text>
                )}
            </View>

        </Pressable>
    )
}

const styles = StyleSheet.create({
    container: {
        width: 100,
        height: 185,
        marginLeft: 10
    },
    imageContainer: {
        width: 100,
        height: 140,
    },
    movieImage: {
        width: 100,
        height: 140,
        borderRadius: 5
    },
    titleContainer: {
        textAlign: 'center'
    },
    title: {
        margin: 1,
        marginTop: 5,
        fontWeight: "900"
    },
    scoreContainer: {
        width: "100%",
        height: 20,
        justifyContent: "flex-start",
        alignItems: "center",
        flexDirection: "row",
    },
    rate: {
        fontSize: 12,
        color: 'rgb(224,175,76)',
        alignItems: 'center',
        fontWeight: "900",
    },
    score: {
        fontSize: 14,
        fontWeight: "900",
        fontStyle: "italic"
    }
})