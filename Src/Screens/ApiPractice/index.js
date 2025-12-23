
import { View, Text } from 'react-native'
import React, { useEffect, useState } from 'react'
import { get } from '../../Api/index'
import { endpoints } from '../../Api/endpoints'
import { Styles } from './style'




const ApiPractice = () => {

    const [claimsData, setClaimsData] = useState("")
    console.log("change")

    const fetchClaims = async () => {

        try {

            const res = await get(endpoints.claims.getPendingClaims)
            console.log(res.data.data, "my response")
            setClaimsData(res.data.data)


        } catch (e) {
            console.log(e, "error in api call")
        }


    }
    useEffect(() => {
        fetchClaims();
    }, []);


    return (

        <View style={Styles.container}>

            <Text> {claimsData[0]?.claimType} </Text>

        </View>
    )
}

export default ApiPractice