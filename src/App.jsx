import React from 'react'
import Navbar from './Navbar'
import data from '../src/data.json'
// import { useState } from 'react'

import Card from './Card';

const App = () => {
  console.log(data.inventory);

  const inventory = data.inventory;



  return (
    <>
    <Navbar/>
    <div className='flex flex-wrap gap-10  m-10 px-30 '>
    {
      inventory.map((i) => (
        <Card
          key={i.id}
          name={i.name}
          image={i.media.images}
          variants={i.variants}
        />
      ))
    }

    </div>
    </>
  )
}

export default App