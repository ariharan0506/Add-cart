import React, { useState } from 'react'
import './weather.css'
import { useReducer,useEffect } from 'react'
import axios from 'axios'

const API_key = `9aa3d231ba34600136ac19f22811bbf3`


const initalValue = {
    loading:false,
    weatherList:null,
    error:'',
}

function ReducerFunction (state,action) {
     

    switch(action.type){

        case "START" :
              return {...state,loading:true,error:'',weatherList:null};
        case "DATALIST":
              return {...state,weatherList:action.payload,loading:false};
        case "ERROR":
              return {...state,error:action.payload,loading:false};
        default :
         return state
    }
}


export const Weather = () => {

    const [city,setCity] = useState('chennai')
    const [state,dispatch] = useReducer(ReducerFunction,initalValue)
    
    const fetchWeather = async (city) =>{
        try {
           dispatch({type:'START'})

           const URL = `https:api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_key}&units=metric`
           const response = await axios.get(URL);
           dispatch({type:'DATALIST',payload:response.data})

        } catch (error) {
            dispatch({type:'ERROR',payload:'City Not Found'})   
        }
    }
    useEffect(()=>{
        fetchWeather(city)
    },[city])

  return (
    <>
    <div className="mainContainer">
            <div className="container">
        <div className="search">
            <input type="text" placeholder='Enter City Name'
               onChange={(e)=>{
                setCity(e.target.value )

                }} 
               value={city} 
              onKeyDown={(e)=>{
                if(e.key === "Enter"){
                    fetchWeather(city)
                    setTimeout(() => {
                        setCity('')
                    }, 300);
                    
                }

            }}/>
            <button onClick={()=>{fetchWeather(city)
                       setTimeout(() => {
                        setCity('')
                    }, 300);
            }}>@</button>
        </div>

        {
            state.loading && <p>Loading</p>
        }
        {
            state.error && <p>City Not Found</p>
        }

        {
            state.weatherList && (
                        <div className="defaultDiv">
        <div className="cityDiv">
        <h2>{state.weatherList.main.temp}'C</h2>
        <h1>{state.weatherList.name}</h1>
        <p>IN</p>
        </div>
        <div className="tude">
            <div className="lat">
                <p>Latitude</p>
                <p>{state.weatherList.coord.lat}</p>
            </div>
            <div className="log">
                <p>Longitude</p>
                <p>{state.weatherList.coord.lon}</p>
            </div>
        </div>
        <div className="someDiv">
            <div className="hum">
                <p>{state.weatherList.main.humidity}%</p>
                <p>Humidity</p>
            </div>
            <div className="kmh">
                <p>{state.weatherList.wind.speed} km/h</p > 
                <p>wind snowed</p>
            </div>
          
        </div>
          <p>Designied by Ari Haran</p>
        </div>
            ) 
        }
        
    </div>

    </div>

    </>
  )
}

/* 
{
    "coord": {
        "lon": 78.1167,
        "lat": 9.9333
    },
    "weather": [
        {
            "id": 721,
            "main": "Haze",
            "description": "haze",
            "icon": "50d"
        }
    ],
    "base": "stations",
    "main": {
        "temp": 30.01,
        "feels_like": 33.26,
        "temp_min": 30.01,
        "temp_max": 30.01,
        "pressure": 1010,
        "humidity": 62,
        "sea_level": 1010,
        "grnd_level": 993
    },
    "visibility": 5000,
    "wind": {
        "speed": 2.06,
        "deg": 340
    },
    "clouds": {
        "all": 40
    },
    "dt": 1757904825,
    "sys": {
        "type": 1,
        "id": 9216,
        "country": "IN",
        "sunrise": 1757896645,
        "sunset": 1757940507
    },
    "timezone": 19800,
    "id": 1264521,
    "name": "Madurai",
    "cod": 200
}
*/
