import React from 'react'
import { Link } from 'react-router-dom'

export const Header = () => {
  return (
    
      <div className='header'>
        <h3>Product</h3>
        <ul>
          <Link to={"/"}><li>Home</li></Link>
          <Link to={"card"}><li>View Cart</li></Link>
          <Link to={"example"}><li>Event</li></Link>
          {/* <Link to={"weather"}><li>Weather </li></Link>
          <Link to={"student"}><li>Student</li></Link> */}
        </ul>
      </div>
    )

    
  }
  
