import { View, Text, StyleSheet, SafeAreaView, ScrollView } from "react-native";
import MovieList from "../components/MovieList";
import { useEffect, useState } from "react";
import { recentlyMoviesApi, randomRefreshMoviesApi, upcomingMoviesApi, recommendMoviesApi, classicMoviesApi } from "../api/Service";
import LoadingCom from "../components/LoadingCom";
export default function HomeScreen({ navigation }) {

    const [nowPlaying, setNowPlaying] = useState([]);
    const [upcoming, setUpcoming] = useState([]);
    const [recommend, setRecommend] = useState([]);
    const [classic, setClassic] = useState([]);
    const [loading, setLoading] = useState(true);


    useEffect(() => {
        //send request to get data
        recentlyMoviesApi().then(res => {
            setNowPlaying(res);
            if (loading) {
                setLoading(false);
            }
            // console.log(res);
        });
        upcomingMoviesApi().then(res => {
            setUpcoming(res);
            if (loading) {
                setLoading(false);
            }
        });
        recommendMoviesApi().then(res => {
            setRecommend(res);
            if (loading) {
                setLoading(false);
            }
        });
        classicMoviesApi().then(res => {
            setClassic(res);
            if (loading) {
                setLoading(false);
            }
        });
    }, [])


    return (
        <View style={styles.container}>
            {loading ? <LoadingCom /> : (
                <ScrollView
                    showsVerticalScrollIndicator={false}>
                    <MovieList title="Now Playing" movieList={nowPlaying} navigation={navigation} />
                    <MovieList title="Upcoming" movieList={upcoming} navigation={navigation} />
                    <MovieList title="Recommend" movieList={recommend} navigation={navigation} />
                    <MovieList title="Classic" movieList={classic} navigation={navigation} />
                </ScrollView>
            )}
        </View>

    )
}

const styles = StyleSheet.create({
    container: {
        // flex: 1,
        // justifyContent: 'center',
        // alignItems: 'center',
        padding: 15,
        // marginLeft: 10
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },


})

