import React, { useState } from "react";

const Form = () => {
  const [data, setData] = useState({
    name: "",
    email: "",
    age: "",
  });
  const [submit, setSubmit] = useState<null | typeof data>(null);
  const [msg, setMsg] = useState('')

  const handleSubmit = () => {
    if (Number(data.age) >= 18) {
      setSubmit(data);

      setMsg ("you are adult");
    } else {
    setSubmit(null)
    setMsg ("you are child");}
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Name"
        value={data.name}
        onChange={(e) => setData({ ...data, name: e.target.value })}
      />
      <input
        type="email"
        placeholder="Email"
        value={data.email}
        onChange={(e) => setData({ ...data, email: e.target.value })}
      />
      <input
        type="number"
        placeholder="Age"
        value={data.age}
        onChange={(e) => setData({ ...data, age: e.target.value })}
      />

      <button onClick={handleSubmit}>Submit</button>
    
      {submit && (
  <div>
    <h3>Submitted Data</h3>
    <p>Name: {submit.name}</p> {/* ← use submit, not data */}
    <p>Email: {submit.email}</p>
    <p>Age: {submit.age}</p>
  </div>
)}

        {msg && 
        <p>{msg}</p>
      }
    </div>
  );
};

export default Form;
