import React from "react";

const CardContent = ({ caption, image }) => {
  return (
    <>
      {caption && <p>{caption}</p>}
      {image && (
        <img
          src={image}
          className="w-full h-75 object-cover"
          alt={caption ?? ""}
        />
      )}
    </>
  );
};

export default CardContent;
