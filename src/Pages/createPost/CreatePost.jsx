import React, { useEffect, useState } from "react";
import { RiImageAddFill } from "react-icons/ri";
import { createPostApi, updatePostApi } from "../../Services/PostService";
const CreatePost = ({ callback, post, isUpdating, setIsUpdating }) => {
  const [body, setBody] = useState(post?.body ?? "");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [imgUrl, seImgtUrl] = useState(post?.image ?? "");

  async function urlToFile() {
    let response = await fetch(post.image);

    let blobData = await response.blob();

    console.log(blobData);

    const x = new File([blobData], "image", { type: "image/jpg" });
    console.log(x);

    setImage(new File([blobData], "image", { type: "image/jpg" }));
  }
  useEffect(() => {
    post && urlToFile();
  }, []);

  const handleSubmit = async (e) => {
    setLoading(true);
    e.preventDefault();
    const formData = new FormData();
    body && formData.append("body", body);
    image && formData.append("image", image);
    let response;
    if (isUpdating) {
      response = await updatePostApi(formData, post.id);
      setIsUpdating(false);
    } else {
      response = await createPostApi(formData);
    }

    if (response.message) {
      // await callback();
      setBody("");
      seImgtUrl(null);
    }

    setLoading(false);
    //
  };

  function handleImage(imageFile) {
    setImage(imageFile);
    let src = URL.createObjectURL(imageFile);
    seImgtUrl(src);
    console.log(url);
  }

  function handleReset() {
    setBody("");
    seImgtUrl(null);
  }

  return (
    <>
      <form
        onSubmit={handleSubmit}
        className="bg-white p-5 my-4 max-w-2xl mx-auto rounded-md shadow-md"
      >
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          className="border rounded-md w-full p-2 resize-none"
          placeholder="What's on Your Mind?..."
          rows={4}
        ></textarea>
        <img src={imgUrl || null} className="w-50 " alt="" />

        <div className="flex justify-between items-center mt-2">
          <label>
            <input
              type="file"
              hidden
              onChange={(e) => handleImage(e.target.files[0])}
            />
            <div className="flex items-center gap-1">
              <RiImageAddFill />
              <span>Image</span>
            </div>
          </label>
          <div className="flex gap-4">
            <button
              onClick={handleReset}
              type="reset"
              className="bg-red-400 rounded-md text-white py-2 px-4 cursor-pointer "
            >
              Cancel
            </button>
            {isUpdating ? (
              <button
                className="bg-green-400 rounded-md text-white py-2 px-4 cursor-pointer "
                onClick={() => setIsUpdating(false)}
              >
                Cancel Update
              </button>
            ) : null}
            <button
              type="submit"
              className="bg-blue-400 rounded-md text-white py-2 px-4 cursor-pointer "
            >
              Post
            </button>
          </div>
        </div>
      </form>
    </>
  );
};

export default CreatePost;
