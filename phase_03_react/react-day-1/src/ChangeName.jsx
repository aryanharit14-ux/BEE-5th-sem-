
function ChangeName({ name, setName }) {
  const changeName = () => {
    setName("aryan");
  };

  return (
    <>
      <h2>Hi {name}</h2>
      <button onClick={changeName}>Change Name</button>
    </>
  );
}

export default ChangeName;