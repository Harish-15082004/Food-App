import './Home.css'
import React, { useState } from 'react'
import Header from '../../components/Header/Header.jsx'
import Exploremenu from '../../components/Exploremenu/Exploremenu.jsx'
import Fooddisplay from '../../components/Fooddisplay/Fooddisplay.jsx'
import AppDownload from '../../components/AppDownload/AppDownload.jsx'

const Home = () => {
    const [category,setCategory]=useState("All");

  return (
    <div>
        <Header/>
        <Exploremenu category={category} setCategory={setCategory}/>
        <Fooddisplay category={category}/>
        <AppDownload/>
    </div>
  )

}

export default Home