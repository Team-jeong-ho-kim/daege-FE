import styled from "@emotion/styled";
import likeIcon from "@assets/like.svg";
import likedIcon from "@assets/like-fill.svg";
import { useState } from "react";

export default function Post({ title, name, major, onClick }) {
  const [likeCount, setLikeCount] = useState(0);
  const [isLiked, setIsLiked] = useState(false);

  return (
    <PostWrapper>
      <Container onClick={onClick}>
        <Posthead>
          <span>2026-09-07</span>
        </Posthead>

        <h1 style={{ margin: "0 8px" }}>{title || "TIL"}</h1>
      </Container>

      <Postfoot>
        {/* 좋아요 버튼 */}
        <LikeButton
          onClick={(event) => {
            event.stopPropagation();

            setIsLiked((prev) => !prev);
            setLikeCount((prev) => (isLiked ? prev - 1 : prev + 1));
          }}
        >
          <Align>
            <img
              src={isLiked ? likedIcon : likeIcon}
              alt="좋아요 아이콘"
              width="24"
              height="24"
            />
            {likeCount}
          </Align>
        </LikeButton>

        {/* 댓글 */}
        <Align>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24">
            <path
              fill="currentColor"
              fillRule="evenodd"
              d="M4.592 15.304C2.344 9.787 6.403 3.75 12.36 3.75h.321a8.07 8.07 0 0 1 8.068 8.068a8.98 8.98 0 0 1-8.982 8.982h-7.82a.75.75 0 0 1-.47-1.335l1.971-1.583a.25.25 0 0 0 .075-.29zM12.36 5.25c-4.893 0-8.226 4.957-6.38 9.488l.932 2.289a1.75 1.75 0 0 1-.525 2.024l-.309.249h5.689a7.48 7.48 0 0 0 7.482-7.482a6.57 6.57 0 0 0-6.568-6.568z"
              clipRule="evenodd"
            />
          </svg>
          0
        </Align>
      </Postfoot>
    </PostWrapper>
  );
}

// 게시글 전체
const PostWrapper = styled.div`
  background-color: #f8f8f8;
  width: 300px;
  border-radius: 8px;
  padding: 0px 8px;
  box-sizing: border-box;
`;

// 게시글 내용
const Container = styled.div`
  display: flex;
  flex-direction: column;
  cursor: pointer;
`;

// 게시글 날짜
const Posthead = styled.div`
  display: flex;
  justify-content: space-between;
  color: #a7a7a7;
  margin: 8px 8px 0 8px;
`;

// 하단 영역
const Postfoot = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding: 8px 0px;
  margin: 6px;
`;

// 좋아요 버튼
const LikeButton = styled.button`
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  color: inherit;
`;

// 아이콘과 숫자 정렬
const Align = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 8px;
`;
