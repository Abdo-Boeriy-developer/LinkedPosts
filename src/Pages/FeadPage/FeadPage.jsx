import React, { useEffect, useState } from "react";
import PostCard from "../../components/PostCard/PostCard";
import { getPostApi } from "../../Services/PostService";
import CreatePost from "../createPost/CreatePost";
import { useQuery } from "@tanstack/react-query";

const FeadPage = () => {
  // const [posts, setPosts] = useState([]);
  // const [loadding, setLoading] = useState(true);

  // async function getAllPosts() {
  //   const response = await getPostApi();

  //   if (response.message) {
  //     setPosts(response.posts);

  //     setLoading(false);
  //   }
  // }

  // useEffect(() => {
  //   getAllPosts();
  // }, []);

  const {
    data: posts,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ["posts"],
    queryFn: getPostApi,
    retry: 0,
    select: (data) => data?.data?.posts,
    // refetchOnMount: false,
    // refetchOnWindowFocus: false,
    // refetchOnReconnect: false,
    // staleTime: 10000,
    // refetchInterval: 3000,
  });

  return (
    <>
      {/* <div className="text-center text-3xl">
        <h1>isLoading : {"" + isLoading}</h1>
        <h1>isFetching : {"" + isFetching}</h1>
      </div> */}

      {/* <CreatePost callback={getPostApi} />
      {posts && posts.length > 0 ? (
        posts.map((post) => (
          <PostCard key={post.id || post._id} post={post} commentLimit={1} />
        ))
      ) : (
        <h2 className="text-center text-2xl text-red-500 pt-5">Loading...</h2>
      )} */}

      {isLoading ? (
        <h2 className="text-center text-3xl mt-5 text-green-500">Loading...</h2>
      ) : isError ? (
        <div className="text-center text-2xl text-red-600">
          <h1>{error.message}</h1>
          <button
            className="bg-green-500 text-white rounded-3xl p-3 "
            onPress={refetch}
          >
            retry
          </button>
        </div>
      ) : (
        posts.map((post) => (
          <PostCard key={post.id || post._id} post={post} commentLimit={1} />
        ))
      )}
    </>
  );
};

export default FeadPage;
