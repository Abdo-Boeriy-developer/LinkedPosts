import React, { useContext } from "react";
import CardHeader from "./CardHeader";
import { StoreContext } from "../../Context/AuthContext";
import { Dropdown, DropdownItem } from "flowbite-react";
import DropDown from "../dropDown/DropDown";
const Comment = ({ postComment, postUserId }) => {
  const { userData } = useContext(StoreContext);

  return (
    <div className=" bg-gray-300 -mx-3 rounded-b-md -mb-3 p-4">
      <div className="flex items-center">
        <CardHeader
          photo={postComment.commentCreator.photo}
          userName={postComment.commentCreator.name}
          date={postComment.createdAt}
        />

        {userData._id === postComment.commentCreator._id &&
          userData._id === postUserId && (
            <>
              <DropDown commentId={postComment._id} />
            </>
          )}
      </div>
      <span className="p-6">{postComment.content}</span>
    </div>
  );
};

export default Comment;
