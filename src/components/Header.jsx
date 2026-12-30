import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
    return (
        <header className='w-full px-2 py-3 bg-gray-700 flex items-center justify-center text-white'>
            <div className="logo flex-1">
                My Logo
            </div>
            <nav className='flex-2'>
                <ul>
                    <li><Link to={'/'}>Home</Link></li>
                    <li><Link to={'/product-create'}>Product</Link></li>
                </ul>
            </nav>
        </header>
    )
}

export default Header