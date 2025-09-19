import axios from "axios";

// Get Tokens from localStorage

const headers = {
  token: localStorage.getItem("token"),
};

// Get All Posts

export const getPostApi = () => {
  return axios.get(`https://linked-posts.routemisr.com/posts?sort=-createdAt`, {
    headers,
  });
};

// Get Single Post

export const singlePost = async (postId) => {
  try {
    const { data } = await axios.get(
      `https://linked-posts.routemisr.com/posts/${postId}`,
      {
        headers,
      }
    );

    console.log(data);
    return data;
  } catch (error) {
    console.log(error);
    return error;
  }
};

// Create Post
export const createPostApi = async (formData) => {
  try {
    const { data } = await axios.post(
      `https://linked-posts.routemisr.com/posts`,
      formData,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );

    return data;
  } catch (error) {
    console.log(error.response);
    return error;
  }
};

// PUt Post
export const updatePostApi = async (formData, postId) => {
  try {
    const { data } = await axios.put(
      `https://linked-posts.routemisr.com/posts/${postId}`,
      formData,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );

    return data;
  } catch (error) {
    console.log(error.response);
    return error;
  }
};
