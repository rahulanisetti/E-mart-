import React from 'react'
import { computerData } from '../data/computers'
import Navbar from '../components/Navbar'
import { Link } from 'react-router-dom'

const CompPage = () => {
  return (
    <>
      <Navbar />

      <div className='pageSection'>
        {computerData.map((item) => {
          return (
            <div key={item.id}>   {/* ✅ Added key */}
              <Link to={`/computers/${item.id}`}>
                <div className="pageImg">
                  <img src={item.image} alt={item.model} /> {/* ✅ Better alt */}
                </div>
              </Link>
              <div className="proModel">
                {item.company}, {item.model}
              </div>
            </div>
          )
        })}
      </div>
    </>
  )
}

export default CompPage
