import { View, Text, StyleSheet, FlatList, Pressable, Image, ScrollView } from "react-native";
import MovieItem from "./MovieItem";

export default function MovieList(props) {

    const { title, movieList, navigation } = props;


    function handleMore() {
        navigation.push("More");
    }

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>{title}</Text>
                <Pressable style={styles.moreBtn} onPress={handleMore}>
                    <Text style={{ color: "#41bd55" }}>More</Text>
                    <Image source={require('../assets/ic_arrow_green_right.png')} style={styles.arrowGreen} />
                </Pressable>
            </View>

            {/* Below Header */}
            <ScrollView
                horizontal={true}
                showsHorizontalScrollIndicator={false}
            >
                {movieList.map((item, index) => {
                    return index === 0
                        ? (<MovieItem movie={item} key={index} style={{ marginLeft: 0 }} navigation={navigation} />)
                        : (<MovieItem movie={item} key={index} navigation={navigation} />);
                    // if (index === 0) {
                    //     return <MovieItem movie={item} key={index} style={{ marginLeft: 0 }} />
                    // } else {
                    //     return <MovieItem movie={item} key={index} />
                    // }
                })}
            </ScrollView>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        marginBottom: 30
    },
    header: {
        fontSize: 30,
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 10
    },
    headerTitle: {
        color: '#494949',
        fontWeight: '900',
        fontSize: 16
    },
    moreBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: 10
    },
    arrowGreen: {
        width: 4,
        height: 5,
        marginLeft: 2
    },
    listWrap: {
        paddingLeft: 15
    }
})