import React, { useState } from 'react'
import StudentCard from './StudentCard'

const StudentForm = () => {

    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [age, setAge] = useState(17)
    const [url, setUrl] = useState("")
    const [student, setStudent] = useState(null)

    const handleSubmit = (e) => {
        e.preventDefault()

        setStudent({
            name,
            email,
            age,
            url
        })
    }

    return (
        <div>
            <form
                onSubmit={handleSubmit}
                style={{
                    border: "1px solid black",
                    width: "400px",
                    padding: "20px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "5px"
                }}
            >
                <label>Name:</label>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <label>Email:</label>
                <input
                    type="text"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <label>Age:</label>
                <input
                    type="text"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                />

                <label>ImageUrl:</label>
                <input
                    type="text"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                />

                <input type="submit" value="Submit" />
            </form>

            {student && <StudentCard std = {student}/>}
        </div>
    )
}

export default StudentForm