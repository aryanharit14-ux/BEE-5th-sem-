import React from 'react'

const StudentCard = ({std}) => {
  return (
    <div>
        <img src={std.url} alt="" />
        <h3>Name : {std.name}</h3>
        <p>Email : {std.email}</p>
        <p>Age : {std.age}</p>
    </div>
  )
}

export default StudentCard