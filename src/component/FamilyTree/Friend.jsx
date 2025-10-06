import React, { useContext } from "react";
import { MoneyContext } from "./FamilyTree";

const Friend = () => {
  const [money, setMoney] = useContext(MoneyContext);
  return (
    <div>
      <h3>Friend</h3>
      <button onClick={() => setMoney(money + 5000)}>Add 5000 tk</button>
    </div>
  );
};

export default Friend;
