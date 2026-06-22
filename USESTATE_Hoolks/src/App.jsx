import React, { useState } from "react";

const App = () => {
  const [num, setNum] = useState(0);
  const [user, setUser] = useState(["Girish", "Vipul", "Sidhu"]);
  function clearValue() {
    setNum(num * 0);
  }
  function increaseValue() {
    setNum(num + 1);
    setUser("Vipul");
  }

  function decreaseValue() {
    setNum(num - 1);
  }
  function jumpValue() {
    setNum(num + 5);
  }

  return (
    <div>
      <h1>
        Number is {num} user name is {user}
      </h1>
      <button onClick={increaseValue}>increase</button>
      <button onClick={decreaseValue}>decrease</button>
      <button onClick={jumpValue}>increase 5</button>
      <button onClick={clearValue}>Clear</button>
    </div>
  );
};

export default App;
