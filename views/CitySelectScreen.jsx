// 选择城市
import { View, Text, StyleSheet, SectionList} from "react-native"
import { useState, useEffect } from "react"

// import custom components
import LoadingCom from "../components/LoadingCom"

// import api
import { findAllCityApi} from "../api/Service"

export default function CitySelectScreen({navigation}){

    // state to store city data
    const [cityData, setCityData] = useState([]);
    const [loaded, setLoaded] = useState(false);

    useEffect(() =>{
        findAllCityApi()
            .then(res=>{
                // console.log(res);
                setCityData(handleCityData(res));
                setLoaded(true);
            })
    },[])


    function handleCityData(cityData){
        // process the data to fit the requirements of sectionList
        return [
            {title : "Recently", data : cityData.lastVisitCityList},
            {title : "Popular", data : cityData.hotCityList},
            {title : "A", data : cityData.allCityList.filter(c=>c.sortLetters === 'a' || c.sortLetters === 'A')},
            {title : "B", data : cityData.allCityList.filter(c=>c.sortLetters === 'b' || c.sortLetters === 'B')},
            {title : "C", data : cityData.allCityList.filter(c=>c.sortLetters === 'c' || c.sortLetters === 'C')},
            {title : "D", data : cityData.allCityList.filter(c=>c.sortLetters === 'd' || c.sortLetters === 'D')},
            {title : "E", data : cityData.allCityList.filter(c=>c.sortLetters === 'e' || c.sortLetters === 'E')},
            {title : "F", data : cityData.allCityList.filter(c=>c.sortLetters === 'f' || c.sortLetters === 'F')},
            {title : "G", data : cityData.allCityList.filter(c=>c.sortLetters === 'g' || c.sortLetters === 'G')},
            {title : "H", data : cityData.allCityList.filter(c=>c.sortLetters === 'h' || c.sortLetters === 'H')},
            {title : "J", data : cityData.allCityList.filter(c=>c.sortLetters === 'j' || c.sortLetters === 'J')},
            {title : "K", data : cityData.allCityList.filter(c=>c.sortLetters === 'k' || c.sortLetters === 'K')},
            {title : "L", data : cityData.allCityList.filter(c=>c.sortLetters === 'l' || c.sortLetters === 'L')},
            {title : "M", data : cityData.allCityList.filter(c=>c.sortLetters === 'm' || c.sortLetters === 'M')},
            {title : "N", data : cityData.allCityList.filter(c=>c.sortLetters === 'n' || c.sortLetters === 'N')},
            {title : "O", data : cityData.allCityList.filter(c=>c.sortLetters === 'o' || c.sortLetters === 'O')},
            {title : "P", data : cityData.allCityList.filter(c=>c.sortLetters === 'p' || c.sortLetters === 'P')},
            {title : "Q", data : cityData.allCityList.filter(c=>c.sortLetters === 'q' || c.sortLetters === 'Q')},
            {title : "R", data : cityData.allCityList.filter(c=>c.sortLetters === 'r' || c.sortLetters === 'R')},
            {title : "S", data : cityData.allCityList.filter(c=>c.sortLetters === 's' || c.sortLetters === 'S')},
            {title : "T", data : cityData.allCityList.filter(c=>c.sortLetters === 't' || c.sortLetters === 'T')},
            {title : "V", data : cityData.allCityList.filter(c=>c.sortLetters === 'v' || c.sortLetters === 'V')},
            {title : "W", data : cityData.allCityList.filter(c=>c.sortLetters === 'w' || c.sortLetters === 'W')},
            {title : "Y", data : cityData.allCityList.filter(c=>c.sortLetters === 'y' || c.sortLetters === 'Y')},
        ]
    }


    // render the title of each section
    function renderSectionHeader({section}){
        return (
            <View style={styles.title}>
                <Text style={styles.titleTxt}>{section.title}</Text>
            </View>
        )
    }

    // render the items of each section
    function renderItem({item}){
        return (
            <View style={styles.cityItem}>
                <Text style={styles.cityItemTxt}>{item.name}</Text>
            </View>
        )
    }

    return (
        <View style={loaded === false ? {
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center'
        } : {}}>
            {
                loaded === false ? <LoadingCom /> : (
                    <SectionList
                        sections={cityData}
                        keyExtractor={(item)=>item.id}
                        renderSectionHeader={renderSectionHeader}
                        renderItem={renderItem}
                        stickySectionHeadersEnabled={true}
                    />
                )
            }
        </View>
    )
}


const styles = StyleSheet.create({
    container: {

    },
    title: {
        // borderWidth: 1,
        backgroundColor: "#ddd",
        height: 40,
        paddingLeft: 10
    },
    titleTxt: {
        fontSize: 16,
        lineHeight: 40,
        fontWeight: "900",
    },
    cityItem: {
        // borderWidth: 1,
        height: 35,
        paddingLeft: 15,
        borderBottomWidth: 1,
        borderBottomColor: "#ddd"
    },
    cityItemTxt: {
        lineHeight: 35
    }
})
