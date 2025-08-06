import React , { useState } from 'react'

const Comments = () => {
    const [p, setInput] = useState([]);

    function display() {
        fetch('https://jsonplaceholder.typicode.com/comments')
            .then(response => response.json())
            .then(deep => setInput(deep))
            .catch(message => console.log(message))

    }
   display() 
    return (
        <div className='grid grid-cols-3'>
            {
                p.map((e) =>
                    <div className='bg-blue-600 text-2xl w-[400px] h-[300px] my-[50px] ml-20 '>

                        <p >postId:{e.userId}</p>
                        <p> iid:{e.id}</p>
                        <p> name:{e.title}</p>
                        <p> email:{email}</p>


                    </div>
                )

            }

        </div>
    )


}

export default Comments