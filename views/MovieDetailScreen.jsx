import { View, Text, StyleSheet, Dimensions, ScrollView, Image, Pressable } from "react-native";
import { useVideoPlayer, VideoView } from 'expo-video';
import { useEffect, useState } from "react";
import { findMovieByIdApi } from "../api/Service";
import LoadingCom from "../components/LoadingCom";


const { width, height } = Dimensions.get("window");

export default function MovieDetailScreen({ route }) {
    const { movieId } = route.params;
    const [movie, setMovie] = useState({});
    const [loading, setLoading] = useState(true);
    // height of the movie intro to auto
    const [isAutoHeight, setIsAutoHeight] = useState(false);

    useEffect(() => {
        findMovieByIdApi(movieId).then(res => {
            setMovie(res);
            // console.log(res);
            setLoading(false);

        });
    }, [movieId]);

    function pressHandle() {
        setIsAutoHeight(!isAutoHeight);
    }


    const player = useVideoPlayer(movie.vd, player => {
        player.loop = true;
        player.play();
    });

    return (
        loading ? <LoadingCom /> : (
            <View>
                {/* Top part: Video */}
                <View style={styles.vdContainer}>
                    <VideoView style={styles.video}
                        player={player}
                        allowsFullscreen
                        allowsPictureInPicture
                        contentFit="contain"
                        nativeControls />
                </View>
                {/* Bottom part: Movie Info */}
                <ScrollView style={styles.container}>
                    {/* Movie Info */}
                    <View style={styles.headerContainer}>
                        {/* Header top: Movie info */}
                        <View style={styles.headerTop}>
                            {/* Left: Movie Poster */}
                            <View style={styles.headerLeft}>
                                <Image source={{ uri: movie.movieImg }} style={styles.movieImg} />
                            </View>
                            {/* Right: Movie Title, Score... */}
                            <View style={styles.headerRight}>
                                <Text style={styles.title}>{movie.title}</Text>
                                <Text style={styles.score}>{movie.average == 0 ? "N/A" : movie.average}</Text>
                                <Text style={styles.commonStyle}>{movie.year}</Text>
                                <Text style={styles.commonStyle}>{movie.genres}</Text>
                                <Text style={styles.commonStyle}>{movie.directors}</Text>
                                <Text style={styles.commonStyle}>{movie.durations} mins</Text>
                                <Text style={styles.commonStyle}>{movie.casts?.length > 13 ? movie.casts.slice(0, 13) + "..." : movie.casts}</Text>
                            </View>
                        </View>

                        {/* Two Buttons */}
                        <View style={styles.headerBottom}>
                            <View style={styles.priceStyle}>
                                <Image source={require("../assets/likeit_default.png")} style={styles.priceImage} />
                                <Text style={styles.priceTxt}>Want To Watch</Text>
                            </View>
                            <View style={styles.priceStyle}>
                                <Image source={require("../assets/star_default.png")} style={styles.priceImage} />
                                <Text style={styles.priceTxt}>Already Seen</Text>
                            </View>
                        </View>

                    </View>
                    {/* Movie Intro */}
                    <Pressable style={[styles.movieIntroContainer, isAutoHeight ? styles.autoHeight : ""]} onPress={pressHandle}>
                        <Text style={styles.movieIntroTxt}>{movie.summary.replace(/<p>([^<]*?)<\/p>/gi, '$1')}</Text>
                    </Pressable>

                </ScrollView>
                {/* Seat Selection */}
                <View style={styles.selectSeatBtnContainer}>
                    <Pressable style={styles.selectSeatBtn}>
                        <Text style={styles.selectSeatBtnTxt}>Select Seat</Text>
                    </Pressable>
                </View>
            </View>
        )
    )
}


const styles = StyleSheet.create({
    vdContainer: {
        width: "100%",
        height: 280,
        backgroundColor: "#000",
        flexDirection: "row",
        justifyContent: 'center',
        alignItems: 'center',
    },
    video: {
        alignSelf: 'center',
        width: 400,
        height: 230,
    },
    container: {
        borderWidth: 1,
        height: height - 280 - 80, //minus the height of the video area 230 and the height of the header area 80
    },
    headerContainer: {
        width: "100%",
        height: 220,
        // borderWidth: 1,
        marginTop: 10
    },
    headerTop: {
        width: "100%",
        height: "80%",
        // borderWidth: 1,
        flexDirection: "row",
    },
    headerLeft: {
        width: "40%",
        height: "100%",
        // borderWidth: 1,
        justifyContent: "center",
    },
    movieImg: {
        width: "100%",
        height: "95%",
        resizeMode: 'contain'
    },
    headerRight: {
        paddingTop: 5
    },
    title: {
        fontSize: 22,
        fontWeight: "900",
        marginBottom: 5,
        width: "70%"
    },
    score: {
        fontSize: 16,
    },
    commonStyle: {
        fontSize: 14,
        marginTop: 8,
        color: "#555"
    },
    headerBottom: {
        flexDirection: "row",
        justifyContent: 'space-around',
        height: "20%",
        alignItems: "center",
        marginTop: 10
    },
    priceStyle: {
        borderRadius: 25,
        justifyContent: 'center',
        width: 160,
        height: 40,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
    },
    priceImage: {
        height: 16,
        width: 16
    },
    priceTxt: {
        fontSize: 16,
        textAlign: 'center',
        marginLeft: 10
    },
    movieIntroContainer: {
        width: "100%",
        height: 100,
        // height: "auto",
        // borderWidth: 1,
        marginTop: 30,
        padding: 10,
        marginBottom: 50
    },
    autoHeight: {
        height: "auto",
    },
    movieIntroTxt: {
        color: '#333',
        lineHeight: 22,
        letterSpacing: 1
    },
    selectSeatBtnContainer: {
        width: "100%",
        height: 60,
        // borderWidth: 1,
        position: "absolute",
        bottom: 50,
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center"
    },
    selectSeatBtn: {
        width: 250,
        height: 40,
        borderRadius: 20,
        backgroundColor: "#41bd55",
    },
    selectSeatBtnTxt: {
        textAlign: "center",
        lineHeight: 40,
        fontSize: 16,
        color: "#fff",
        fontWeight: "900",
    }
})