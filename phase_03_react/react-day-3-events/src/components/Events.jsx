import React,{useState} from 'react'

const Events = () => {
    const [text, setText] = useState('')

    const handleCLick = (name) => {
        alert(`Welcome ${name}`)
    }

    const handleChange = (event) =>{

        setText(event.target.value)
    }
  return (
    <div>
        <button onClick = {() => handleCLick(text)}>Greet</button>
        <br/>
        <br/>
        <input type = "text" placeholder='Entername' onChange = {handleChange}/>
        <br/>
        <h2>{text}</h2>
    </div>
  )
}

export default Events