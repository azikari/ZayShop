import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-[#1d242d] text-gray-300 py-8 font-roboto">
      <div className="container mx-auto px-6 text-left text-lg">
        <span>
          Copyright &copy; 2021 Company Name | Designed by{' '}
          <a
            href="https://templatemo.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-[#198754] transition-colors"
          >
            Karima
          </a>
        </span>
      </div>
    </footer>
  )
}

export default Footer
