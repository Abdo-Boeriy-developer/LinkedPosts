import React, { useContext, useState } from "react";
import CardHeader from "../card/CardHeader";
import CardContent from "../card/CardContent";
import CardFooter from "../card/CardFooter";
import CardAction from "../card/CardAction";
import Comment from "../card/Comment";
import CreatePost from "../../Pages/createPost/CreatePost";
import axios from "axios";
import { useMutation } from "@tanstack/react-query";
import { createComment } from "../../Services/commentServices";
import { queryClient } from "../../main";
const PostCard = ({ post, commentLimit }) => {
  const [content, setContent] = useState("");
  const [comments, setComments] = useState(post.comments);
  const [loading, setLoading] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  // const createComment = async () => {
  //   if (content == "") return;
  //   setLoading(true);
  //   const response = await addComment(post.id, content);
  //   setComments(response.comments);
  //   setLoading(false);
  //   setContent("");
  // };

  // async function getpostComment() {
  //   const response = await getCommentApi(post.id);
  //   setComments(response.comments);
  // }

  const { isPending, mutate: createComments } = useMutation({
    mutationKey: ["create-post"],
    mutationFn: () => createComment(content, post.id),
    onSuccess: () => {
      queryClient.invalidateQueries(["posts"]);
      setContent("");
    },
  });

  return (
    <>
      {isUpdating ? (
        <CreatePost
          post={post}
          isUpdating={isUpdating}
          setIsUpdating={setIsUpdating}
        />
      ) : (
        <div className="bg-white overflow-hidden max-w-2xl rounded-md shadow-md h-auto py-3 px-3 my-5 mx-auto ">
          <CardHeader
            photo={post.user.photo}
            userName={post.user.name}
            date={post.createdAt}
            post={post.user._id}
            setIsUpdating={setIsUpdating}
            isUpdating={isUpdating}
          />
          <CardContent caption={post.body} image={post.image} />
          <CardFooter number={comments.length} />
          <CardAction postId={post._id} />
          <div className="flex gap-2 my-2">
            <input
              value={content}
              onChange={(e) => setContent(e.target.value)}
              type="text"
              placeholder="Comentn..."
              className="bg-white w-full rounded-2xl border border-gray-200 px-3 py-2"
            />
            <button
              // onClick={() => createComment()}
              onClick={() => createComments()}
              className="w-[20%] bg-blue-500 text-white rounded-2xl
           text-sm
           cursor-pointer"
              disabled={content.length < 2}
            >
              Add Comment
            </button>
          </div>
          {isPending && <h1>Loadding...</h1>}
          {comments?.length &&
            comments
              .slice(0, commentLimit)
              .map((comment) => (
                <Comment
                  key={comment._id}
                  postComment={comment}
                  postUserId={post.user._id}
                />
              ))}
        </div>
      )}
    </>
  );
};

export default PostCard;
