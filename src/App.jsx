import React from 'react'
import Navbar from './components/Navbar'
import Slide from './components/Slide'
import Card from './components/Card'
import Footer from './components/Footer'

const App = () => {
  return (
    <div className='w-75 mx-auto'>
     <Navbar/>
     <Slide/>
     <Card/>
     <Footer/>

    </div>
  )
}

export default App