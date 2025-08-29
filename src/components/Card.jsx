import React from 'react'
import Cards from './Cards'

const card = () => {
  return (
     <div className='container mt-5'>
     <div className="row">
        <div className="col-sm-12 col-md-6 col-lg-4 d-flex justify-content-center mb-4">
            <Cards/>
        </div>
        <div className="col-sm-12 col-md-6 col-lg-4 d-flex justify-content-center mb-4">
            <Cards/>
        </div>
        <div className="col-sm-12 col-md-6 col-lg-4 d-flex justify-content-center mb-4">
            <Cards/>
        </div>
        <div className="col-sm-12 col-md-6 col-lg-4 d-flex justify-content-center mb-4">
            <Cards/>
        </div>
        <div className="col-sm-12 col-md-6 col-lg-4 d-flex justify-content-center mb-4">
            <Cards/>
        </div>
        </div>
        </div>

  )
}

export default card