'use client'
import React, { useState } from 'react'
import { cars } from './data'

const Home = () => {
  const [cat,setCat]= useState("All")

   const filterCats = cat ==="All"? cars:
   cat ==="Best"? cars.filter(el =>el.isBest ===true):
   cat ==="Sale"? cars.filter(el =>el.isSale ===true):
   cars.filter(el => el.category === cat)

  return (
    <>
    <nav>
      <div onClick={()=> setCat("All")} className="cat">
        <img src="https://i0.wp.com/www.theengineeringchoice.org/wp-content/uploads/2026/01/Types-Of-Car-Body-Styles.webp" alt="" />
        <p>All</p>
      </div>
      <div onClick={()=> setCat("Sport")} className="cat">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9LSaUlQbhnm0ltLMKqiQzfnZCoSa6OhXTsreACc-N-w&s" alt="" />
        <p>Sport</p>
      </div>
      <div onClick={()=> setCat("Luxury")} className="cat">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_nKhxegLmIMuw3hwYUP4qeD_jS37CxxtIaxjecHbCk-oa92UgZMvwVnq9&s=10" alt="" />
        <p>Luxury</p>
      </div>
      <div onClick={()=> setCat("SUV")} className="cat">
        <img src="https://www.sportcar-center.com/photos/cars/custom/444391_GD8E8EiGIwxDS5Lc2jKqILhdy6QWfjKQ.jpg.optimized.jpg" alt="" />
        <p>SUV</p>
      </div>
      <div onClick={()=> setCat("Electric")} className="cat">
        <img src="https://devel.prom.uz/upload/products/e6/a8/e6a8b2b2274507793bda72873441d318.png" alt="" />
        <p>Electric</p>
      </div>
      <div onClick={()=> setCat("Sedan")} className="cat">
        <img src="https://media.cdn-jaguarlandrover.com/api/v2/images/116178/w/1600.jpg" alt="" />
        <p>Sedan</p>
      </div>
    </nav>
    <nav>
      <button className='best' onClick={()=>setCat("Best")}>Best</button>
      <button className='sale' onClick={()=>setCat("Sale")}>Sale</button>
    </nav>
    <div className="wrap">
      {filterCats.map((el)=>(
        <div className="card" key={el.id}>
          <img src={el.images[0]} alt="" />
          {el.isBest && <button style={{background:"dodgerblue"}}>Best</button>}
          {el.isSale && <button style={{background:"crimson"}}>Sale</button>}
          <p>{el.name}</p>
          <p>{el.price.toLocaleString()}so'm</p>
          <div className="colors">
            {el.color.map(col =>{
              <span style={{background:col.code}} key={col.color}></span>
            })}
          </div>
        </div>
      ))}
    </div>
    </>
  )
}

export default Home
