import React, { useState } from "react";
import {
  deleteCommentApi,
  getCommentApi,
} from "../../Services/commentServices";
import { Dropdown, DropdownItem } from "flowbite-react";

const DropDown = ({ commentId, callBack }) => {
  // deletComment
  const [loading, setLoading] = useState(false);

  async function deletComment(commentId) {
    setLoading(true);
    const response = await deleteCommentApi(commentId);

  }

  return (
    <Dropdown label="Dropdown" className="bg-red-500">
      <DropdownItem onClick={() => alert("Dashboard!")}>Edit</DropdownItem>
      <DropdownItem onClick={() => deletComment(commentId)}>
        Delete
      </DropdownItem>
    </Dropdown>
  );
};

export default DropDown;
