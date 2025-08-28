// Search Screen


import { View, Text, StyleSheet } from "react-native";

//import custom components
import LabelCom from "../components/LabelCom";
import LoadingCom from "../components/LoadingCom";
import MovieSearchItem from "../components/SearchItem";
import { useFocusEffect } from "@react-navigation/native";

//import react-redux
import { SafeAreaView } from "react-native-safe-area-context";
import { useState, useEffect, useCallback } from "react";
import { useSelector, useDispatch } from "react-redux";
import { updateSearchContent } from "../redux/slice";
//import api
import { findMovieByTitleApi } from "../api/Service";

export default function SearchScreen({ navigation }) {
    const searchContent = useSelector((state) => state.movie.searchContent);
    const searchHistory = useSelector((state) => state.movie.searchHistory);
    const hotSearchItem = useSelector((state) => state.movie.hotSearchItem);
    const dispatch = useDispatch();

    //state of search result
    const [searchResult, setSearchResult] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (searchContent) {
            setIsLoading(true);
            setSearchResult([]);
            //send request if searchContent is not empty
            findMovieByTitleApi(searchContent).then((res) => {
                setSearchResult(res);
                setIsLoading(false);
            })
        }

    }, [searchContent])


    //clear search content when leave the screen
    useFocusEffect(
        useCallback(()=>{
            //clear search content in store
            dispatch(updateSearchContent(""));
        },[])
    )

    return (
        <SafeAreaView style={[styles.container, searchContent.length > 0 && isLoading
            ? { flex: 1, justifyContent: "center", alignItems: "center" } : {}]}>
            {
                // Search content is empty or not?
                searchContent.length > 0 ? (
                    <View>
                        {/* Search result is empty or not? */}
                        {
                            searchResult.length > 0 ? (
                                <View>
                                    {searchResult.map((item, index) => {
                                        return (
                                            <MovieSearchItem item={item} navigation={navigation} key={index} />
                                        )
                                    })}
                                </View>

                            ) : (
                                <View>
                                    {
                                        isLoading ? (
                                            <LoadingCom />
                                        ) : (
                                            <Text style={styles.noContentTxt}>No search result</Text>
                                        )
                                    }
                                </View>
                            )
                        }
                    </View>)
                    : <View>
                        {searchHistory.length > 0 ? (<LabelCom data={searchHistory} title="Search History" />) : null}
                        <LabelCom data={hotSearchItem} title="Hot Search" />
                    </View>
            }
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        padding: 10,
        // marginTop: 20
    },
    noContentTxt: {
        textAlign: 'center',
        marginTop: 50
    }
})