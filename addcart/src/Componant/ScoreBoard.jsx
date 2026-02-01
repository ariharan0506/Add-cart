import React from 'react'
import { useState,useEffect } from 'react'

// https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key}&units=metric
// 9aa3d231ba34600136ac19f22811bbf3

export const ScoreBoard = () => {

    const balls = 6;

    const [score,setScore] =useState(0)
    const [over,setOver] =useState(0)
    const [ball,setBall] = useState(0)
    const [wicket,setWicket] =useState(0)

    useEffect(()=>{
        if(ball <= 6){
        }
        else{
            setBall(0)
        }
    return(
        setOver(ball > 6 ? (over + 1) : over)
    )

    },[ball])


    

 function handleClickValue(value,index) {
    if(value === "W"){
     setBall(ball + 1)
        if(wicket >= 10){
           
        }
        setWicket(wicket + 1)
    }
    else{
    setScore(score + value)
    setBall(ball + 1)

    }
 }

 const  handleRestart = () => {
    setScore(0);
    setBall(0)
    setOver(0);
    setWicket(0);
 }

  return (
    <>
    <div className="mainscoreboard">
        {
            wicket <= 9 ? 
            (
                <>
    <div className="scoreboard">
           <h1>Score : {score} / {wicket}</h1>
           <h2>Over : {over}.{ball}</h2>
    </div>

    <div className="listruns">
        {[1,2,3,4,6,"W"].map((run,index)=>(
            <li key={index}><button onClick={()=>handleClickValue(run,index)}>{run}</button></li>
        ))}
    </div>

   
                </>
            )   
            : 
        (
            <div className='allout'>
                <h2>TEAM IS ALLOUT</h2>
                <button onClick={handleRestart}>Restart</button>
            </div>
        )         
        }
    </div>
    </>
  )
}
