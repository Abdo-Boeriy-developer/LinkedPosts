import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { singlePost } from "../../Services/PostService";
import PostCard from "../../components/PostCard/PostCard";

const PostDetails = () => {
  const { postId } = useParams();

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  const getSinglePostDetials = async () => {
    try {
      const response = await singlePost(postId);
      if (response.post) {
        setPost(response.post);
        setLoading(false);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getSinglePostDetials();
  }, []);

  return (
    <>
      {post ? (
        <PostCard commentLimit={post.comments.length} post={post} />
      ) : (
        <h2>Loadding...</h2>
      )}
    </>
  );
};

export default PostDetails;
