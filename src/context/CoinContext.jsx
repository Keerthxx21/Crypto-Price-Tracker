import { createContext, useState, useEffect } from "react";


export const CoinContext = createContext();

const CoinContextProvider = (props)=>{

    const [allCoin, setAllCoin]= useState([]);
    const [currency, setCurrency]= useState({
        name: "usd",
        symbol: "$"
    })

    const fetchAllCoin = async ()=>{
const options = {
  method: 'GET',
  headers: {accept: 'application/json', 'x-cg-demo-api-key': 'CG-9CwnrQG14z878VTWkU31weoE'}
};

fetch(`https://api.coingecko.com/api/v3/coins/markets?vs_currency=${currency.name}&order=market_cap_desc&per_page=100&page=1&sparkline=false&price_change_percentage=1h,24h,7d`,options)
    .then(response=>response.json())
    .then(response=>setAllCoin(response))
    .catch(err=>console.error(err));
    
    } 

useEffect(()=>{
    fetchAllCoin();
},[currency])
 

    const contextValue = {
        allCoin, currency, setCurrency
    }

    return(
        <CoinContext.Provider value={contextValue}>
            {props.children}
        </CoinContext.Provider>
    )
}

export default CoinContextProvider;