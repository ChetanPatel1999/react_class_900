import React from 'react'

const Card = ({ user, age, setUser, setAge }) => {

    return (
        <div>
            <h1>{user}</h1>
            <h1>{age}</h1>
            <button onClick={() => {
                setUser("shyam")
                setAge(70)
            }} >change</button>
        </div>
    )
}

export default Card
