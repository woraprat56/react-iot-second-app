import React from 'react'
import { Link } from 'react-router-dom'

export default function NavBar() {
  return (
    <div style={{
    difplay: "flex", 
    justifyContent: "center",
    gap: "20px", 
    padding: "28px", 
    background: "lightblue",
    }}>
      <Link to= "/">Home</Link>
      <Link to= "/ninnin/pageb">PageB</Link>
      {/* <Link to= "/pagec">PageC</Link> */}
      <a href="/pagec">PageC</a>
    </div>
  )
}
