import React, { useContext } from "react";
import imgUser from "../../assets/istockphoto-1300845620-612x612.jpg";
import { StoreContext } from "../../Context/AuthContext";
import { Dropdown, DropdownItem } from "flowbite-react";

const CardHeader = ({
  photo,
  userName,
  date,
  commentId,
  post,
  callBack,
  setIsUpdating,
  isUpdating,
}) => {
  const { userData } = useContext(StoreContext);

  return (
    <div className="w-full h-16 flex items-center  justify-between ">
      <div className="flex">
        <img
          onError={(e) => (e.target.src = imgUser)}
          className=" rounded-full w-10 h-10 mr-3"
          src={photo}
          alt=""
        />
        <div>
          <h3 className="text-md font-semibold ">{userName}</h3>
          <p className="text-xs text-gray-500">
            {date.split(".", 1)[0].split("T").join(" ")}
          </p>
        </div>
      </div>
      {userData._id === post && (
        <Dropdown label="Dropdown" className="bg-red-500">
          <DropdownItem onClick={() => setIsUpdating(true)}>Edit</DropdownItem>
          <DropdownItem>Delete</DropdownItem>
        </Dropdown>
      )}
    </div>
  );
};

export default CardHeader;
