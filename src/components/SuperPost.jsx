import styled from "@emotion/styled";
import likeIcon from "@assets/like.svg";
import likedIcon from "@assets/like-fill.svg";
import commentIcon from "@assets/comment.svg";
import { useState } from "react";

export default function SuperPost({ title, name, major, onClick }) {
  const [likeCount, likeSetCount] = useState(0);
  const [commentCount, commentSetCount] = useState(0);
  return (
    <>
      <Post>
        <span onClick={onClick}>
          <Posthead></Posthead>
          <h1 style={{ margin: "18px" }}>TIL/FE</h1>
        </span>
        <Postfoot></Postfoot>
      </Post>
    </>
  );
}

const Posthead = styled.div`
  display: flex;
  justify-content: space-between;
  color: #a7a7a7;
  margin: 18px;
`;

const Post = styled.div`
  background-color: #f8f8f8;
  width: 50%;
  border-radius: 8px;
  padding: 0px 8px;
  border-sizing: border-box;
  cursor: pointer;
`;

const Postfoot = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding: 8px 0px;
  list-style: none;
  margin: 18px;
`;
const Align = styled.div`
  display: flex;
  flex-direction: row;
  gap: 8px;
`;
