import React from 'react'

const Title = ({ title, subTitle }) => {
  return (
    <>
      <h2 className="text-5xl font-light text-gray-800 mb-5">
        {title || 'Our Services'}
      </h2>

      <p className="text-lg font-light text-gray-600 max-w-xl mx-auto mb-16">
        {subTitle}
      </p>
    </>
  )
}

export default Title
