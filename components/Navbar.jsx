import React from 'react'
import { CheckSquare } from 'lucide-react'

const Navbar = () => {
    return (
        
        <nav className="flex justify-between items-center bg-linear-to-r from-violet-700 to-fuchsia-600 text-white py-4 px-6 md:px-12 shadow-lg w-full sticky top-0 z-50">
            <div className="flex items-center gap-2 logo transition-transform hover:scale-105 duration-300 cursor-pointer">
                <CheckSquare size={28} className="text-violet-200" />
                <span className='font-extrabold text-2xl tracking-wide'>TodoJat</span>
            </div>
            <ul className='flex gap-6 md:gap-10 font-medium text-sm md:text-base'>
                <li className='cursor-pointer transition-all duration-300 hover:text-fuchsia-200 hover:-translate-y-0.5 relative after:content-[""] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-fuchsia-200 after:transition-all hover:after:w-full'>Home</li>
                <li className='cursor-pointer transition-all duration-300 hover:text-fuchsia-200 hover:-translate-y-0.5 relative after:content-[""] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-fuchsia-200 after:transition-all hover:after:w-full'>Tasks</li>
            </ul>
        </nav>
    )
}

export default Navbar
