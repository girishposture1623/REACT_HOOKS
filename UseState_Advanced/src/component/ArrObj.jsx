import React, { useState } from "react";

const ArrObj = () => {
  const [arr, setArr] = useState([10, 20, 30]);
  const btnClick = () => {
    // const [user, setUser] = useState({
    //   name: "Girish",
    //   age: 22,
    // });
    // const newUser = { ...user };
    // newUser.name = "Vipul";
    // newUser.age = 23;
    // setUser(newUser);
    // setUser(prev=>({...prev,name:'Vipul',age:21}))

    const newArr = [...arr];
    newArr.push(20);
    // console.log(newArr)
    setArr(newArr);
    console.log(newArr);
  };
  return (
    <div>
      <h1>
        {/* Name:{user.name} <br /> Age:{user.age} */}
        {arr}
      </h1>
      <button onClick={btnClick}>Click</button>
    </div>
  );
};

export default ArrObj;
