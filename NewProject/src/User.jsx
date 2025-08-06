import React , { useState }from 'react'

const User = () => {
    const [ap, setInput] = useState([]);

    function display() {
        fetch('https://jsonplaceholder.typicode.com/users')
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

                        <p>id:{e.id}</p>
                        <p> name:{e.name}</p>
                        <p> username:{e.username}</p>
                        <p>email:{e.email}</p>

                    </div>
                )

            }

        </div>
    )

}

export default User