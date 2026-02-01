import React, { useState,useContext } from 'react'
import { Link } from 'react-router-dom'
import {Card} from './Card'
import dataList from '../data/api'
import { cardContext } from '../App'



export const Home = () => {


  const [products,setProducts] = useState(dataList);
  const {cardList,setCardList} =useContext(cardContext)
  

const addCard = (product) =>{
  setCardList((preCard) => [...preCard,product]);
}
const removeCard = (id) =>{
  setCardList((preRemove) => preRemove.filter((item)=>item.id !== id))
  
}

  return (
    <>
    <div className='productDiv'>
      {
        products.map((product)=>(
          <div key={product.id} className='productMainDiv'>
            <img src="img1.jpg" alt="" />
            <h3>{product.name.length <=15 ? product.name :product.name.substring(0,15) + "..."}</h3>
            <p>{product.amount}</p>
            <p>{product.shop.length <=15 ? product.shop :product.shop.substring(0,18) + "..."}</p>
            <p>{product.ftype.length <=15 ? product.ftype :product.ftype.substring(0,15) + "..."}</p>
            {
              cardList.includes(product) ? (
                <button onClick={()=>removeCard(product.id)}>Remove Add Card</button> ) : ( 
                <button onClick={()=>addCard(product)}>Add To Card</button>
              )
            }
            
            </div>
        )
        )
      }
    </div>
    </>
  )
}

