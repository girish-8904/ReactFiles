import React, { useState } from 'react'
import { Link } from 'react-router'
export default function Home() {
    return (
        <div>

            <div> HOME Page</div>
            <div className='flex gap-[30px]'>
                <Link to='/NewP'>
                    <button className='border-2 p-2 rounded-x1 bg-amber-300 text-black'>Posts</button>
                </Link>

                 <Link to='/Comments'>
                    <button className='border-2 p-2 rounded-x1 '> Comments</button>
                </Link>

                <Link to='/Albums'>
                    <button className='border-2 p-2 rounded-x1'>Albums</button>
                </Link>

                 <Link to='/ToDos'>
                    <button className='border-2 p-2 rounded-x1 '> ToDos</button>
                </Link>

                 <Link to='/User'>
                    <button className='border-2 p-2 rounded-x1 '>User </button>
                </Link>




            </div>


        </div>
    )
}

