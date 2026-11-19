import Counter from "./Counter"
import ChangeName from "./ChangeName"
// Create Component ChangeName.jsx
// h2 => Hi {initialName}
// button => Change Name => Hi {changeName}

function App(){
  const [name, setName] = useState("Aryan");
  return (
    <>
      <h1>Hello World</h1>
      <h1>Hello {name}</h1>
      {islogged? <p>Online</p> : <p>Offline</p>}
      <Counter/>
      <ChangeName name={name} setName={setName} />
    </>
  )
}
export default App
