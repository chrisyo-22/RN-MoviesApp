import { View, Text, StyleSheet, Dimensions, FlatList, ActivityIndicator } from "react-native";
import { useEffect, useState } from "react";

//import custom components
import LoadingCom from "./LoadingCom";
import MovieItemCell from "./MovieCell";
//import api
import { recentlyMoviesApi, upcomingMoviesApi, queryMoviesApi, randomRefreshMoviesApi, totalPages } from "../api/Service";

let currentPage = 1;
const { width } = Dimensions.get("window");

export default function MoreMovie(props) {
    const [loading, setLoading] = useState(true);
    const [movieList, setMovieList] = useState([]);
    const { type, navigation } = props;
    const [headerRefreshing, setHeaderRefreshing] = useState(false);
    const [footerRefreshing, setFooterRefreshing] = useState(false);


    useEffect(() => {
        if (type === "nowPlaying") {
            // recentlyMoviesApi().then(res => {
            //     setMovieList(res);
            //     setLoading(false);
            // })
            currentPage = 1;

        }
        else if (type === "upcoming") {
            // upcomingMoviesApi().then(res => {
            //     setMovieList(res);
            //     setLoading(false);
            // })
            currentPage = 10;
        }
        queryMoviesApi(currentPage).then(res => {
            setMovieList(res);
            setLoading(false);
        })

    }, []);

    function refreshHandle() {
        //query movie from server and update the movie list
        setHeaderRefreshing(true);
        randomRefreshMoviesApi().then(res => {
            setMovieList([...res, ...movieList]);
            setHeaderRefreshing(false);
        })
    }

    function endReachHandle() {
        setFooterRefreshing(true);
        //exceed the total pages, no more movie to load
        if (currentPage >= totalPages) {
            setFooterRefreshing(false);
            return;
        }
        currentPage++;
        //load more movie from server and update the movie list
        queryMoviesApi(currentPage).then(res => {
            setMovieList([...movieList, ...res]);
            setFooterRefreshing(false);
        })
    }

    function renderFooter() {
        if (footerRefreshing) {
            return (
                <View style={styles.footerStyle}>
                    {footerRefreshing ? <ActivityIndicator /> : <Text>Load More</Text>}
                </View>
            )
        }

    }

    return (
        <View style={styles.flex}>
            {loading ? <LoadingCom /> : (
                <FlatList
                    data={movieList}
                    renderItem={({ item }) => (
                        <MovieItemCell movie={item} onPress={() => { navigation.navigate("MovieDetail", { movieId: item.id }) }} />
                    )}
                    keyExtractor={(item) => item.id + new Date().getTime() + Math.floor(Math.random() * 1000000)}
                    // Pull to refresh
                    refreshing={headerRefreshing}
                    onRefresh={refreshHandle}
                    //Pull up to load more
                    onEndReached={endReachHandle}
                    onEndReachedThreshold={0.1}
                />
            )}

            {renderFooter()}
        </View>

    )
}


const styles = StyleSheet.create({
    flex: {
        flex: 1,
    },
    barStyle: {
        height: 48,
        width: width,
        justifyContent: "center",
        backgroundColor: "#268dcd",
    },
    txtStyle: {
        color: "#fff",
        textAlign: "center",
        fontSize: 18,
    },
    footerStyle: {
        height: 48,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#fff",
    },
});