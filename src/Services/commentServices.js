import axios from "axios";

const headers = {
  token: localStorage.getItem("token"),
};

export const createComment = (content, post) => {
  return axios.post(
    `https://linked-posts.routemisr.com/comments`,
    {
      content: content,
      post: post,
    },
    {
      headers,
    }
  );
};

// delete Comment Api

export const deleteCommentApi = async (commentId) => {
  try {
    const { data } = await axios.delete(
      `https://linked-posts.routemisr.com/comments/${commentId}`,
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

// Get Comment Post

export const getCommentApi = async (postId) => {
  try {
    const { data } = await axios.get(
      `https://linked-posts.routemisr.com/posts/${postId}/comments`,
      {
        headers,
      }
    );
    console.log(data);

    return data;
  } catch (error) {
    console.log(error);
  }
};
