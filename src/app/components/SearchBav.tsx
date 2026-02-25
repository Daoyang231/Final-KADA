import { Search } from 'lucide-react';
import React from 'react'

function SearchBav() {
  return (
    <div  className='hidden sm:flex items-center gap-2 rounded-md ring-1 ring-gray-200 px-2 py-1 shadow-2xl'>
      <Search className='w-4 h-4 text-gray-500'/>
      <input type="search" id='search' placeholder='Search...' className='text-sm outline-0'/>
    </div>
  )
}

export default SearchBav;
