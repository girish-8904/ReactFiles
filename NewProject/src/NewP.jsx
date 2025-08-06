import React, { useState } from 'react'

const NewP = () => {
    const [ap, setInput] = useState([]);

    function display() {
        fetch('https://jsonplaceholder.typicode.com/posts')
            .then(response => response.json())
            .then(deep => setInput(deep))
            .catch(message => console.log(message))

    }
    display()
    return (
        <div className='grid grid-cols-3'>
            {
                ap.map((e) =>
                    <div className='bg-red-600 text-2xl w-[400px] h-[300px] my-[50px] ml-20 '>

                        <p >userid:{e.userId}</p>
                        <p> id:{e.id}</p>
                        <p> title:{e.title}</p>


                    </div>
                )

            }

        </div>
    )
}

export default NewP