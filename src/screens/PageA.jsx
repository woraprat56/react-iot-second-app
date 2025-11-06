//rfc, rfce, rafc, rafce
import React from 'react'
import Header from './../components/Header'
import Footer from './../components/Footer'
import NavBar from './../components/NavBar'
import img1 from './../assets/img1.jpg'
import img2 from './../assets/img2.jpg'


export default function PageA() {
  return (
    <>
      <NavBar/>
      <Header />
      PageA
      <img style= {{width:"100px"}}
       src="https://cdn.pixabay.com/photo/2025/10/02/15/18/sheikh-zayed-grand-mosque-9868660_1280.jpg" 
       alt=""/>
       <br />
       <img style= {{width:"100px"}} src={img1} alt= "รูป1" />
       <br />
       <img style= {{width:"100px"}} src={img2} alt= "รูป2" />
      <Footer />
    </>
  )
}
