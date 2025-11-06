import React from 'react'
import { BrowserRouter, Router, Route } from 'react-router-dom'
import PageA from './screens/PageA'
import PageB from './screens/PageB'
import PageC from './screens/PageC'

export default function App() {
  return (
    <>
      <BrowserRouter>
        <Router>
          <Route path='/' element={<PageA />} />
          <Route path='ninnin/pageb' element={<PageB />} />
          <Route path='/pagec' element={<PageC />} />
        </Router>
      </BrowserRouter>
    </>
  )
}
