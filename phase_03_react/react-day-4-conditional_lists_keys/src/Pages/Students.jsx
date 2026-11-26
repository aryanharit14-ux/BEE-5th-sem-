import React from "react";

const Students = () => {
  const names = ["Aryan", "John", "Doe", "Jane", "Smith"];

  return (
    <div>
      {names.map((el, index) => (
        <div key={index}>
          <h1>Name: {el}</h1>
        </div>
      ))}
    </div>
  );
};

export default Students;