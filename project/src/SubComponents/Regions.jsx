import React from 'react'

const Regions = () => {
  return (
    <>
      <section id='regions'>
        <h1>POPULAR RENTAL AREAS</h1>

        <p>
          Explore the most sought-after neighborhoods in and around New York. 
          UrbanLease brings you verified rental properties in scenic and 
          convenient locations—perfect for every lifestyle.
        </p>

        <div className="region_container">

          <div className="card">
            <img src="/region1.jpg" alt="mountains" />
            <h2>Uptown Hills</h2>
            <p><span>90</span> Rentals Available</p> 
          </div>

          <div className="card">
            <img src="/region2.jpg" alt="coastline" />
            <h2>Riverside View</h2>
            <p><span>52</span> Rentals Available</p> 
          </div>

        </div>
      </section>
    </>
  )
}

export default Regions
