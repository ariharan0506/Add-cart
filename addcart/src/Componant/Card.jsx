import React, { createContext, useState ,useEffect } from 'react'
import { useContext } from 'react'
import { cardContext } from '../App'

export const Card = () => {


  const {cardList,setCardList} = useContext(cardContext)
  const [total,setTotal] = useState(0)

  useEffect(() => {
     setTotal(cardList.reduce((acc,curr)=> acc + Number(curr.amount) ,0).toFixed(2))
    
  }, [cardList])
  
  

  return (
    <>
    <div className='cardProduct'>
      
      {
        cardList.map((cardDetails)=>(
        <div className="cardPro" key={cardDetails.id}>
          <img src="img1.jpg" alt="" />
          <p>{cardDetails.name}</p>
          <p>{cardDetails.amount}</p>
        </div>

        ))
      }
    </div>

    <h2>TotalAmount:{total}</h2>
    </>
  )
}
