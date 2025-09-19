import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { decrease, increase, increaseByAmount } from "../../redux/store";

const Profile = () => {
  const { userName, count } = useSelector((store) => store.counterReducer);

  const dispatch = useDispatch();

  return (
    <div>
      <div className="text-center pt-5">
        <h1>profileApp</h1>
        <h2>{userName}</h2>
        <h2>{count}</h2>
        <div className="flex gap-5"></div>
        <button
          onClick={() => dispatch(increase())}
          className="bg-red-500 p-3 border border-amber-50 cursor-pointer rounded-2xl"
        >
          increase
        </button>
        <button
          onClick={() => dispatch(decrease())}
          className="bg-red-500 p-3 border border-amber-50 cursor-pointer rounded-2xl"
        >
          decrease
        </button>
        <button
          onClick={() => dispatch(increaseByAmount(5))}
          className="bg-red-500 p-3 border border-amber-50 cursor-pointer rounded-2xl"
        >
          increaseByAmount
        </button>
      </div>
    </div>
  );
};

export default Profile;
