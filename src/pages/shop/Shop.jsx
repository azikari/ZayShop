import React from 'react'
import InfoSection from '../../components/infosection/InfoSection.jsx'
import Brands from '../../components/brands/Brands.jsx'
import Store from './store/Store.jsx'

const Shop = () => {
  return (
    <div>
      <Store />
      <Brands />
      <InfoSection />
    </div>
  )
}

export default Shop