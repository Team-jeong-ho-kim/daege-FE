import styled from "@emotion/styled";

import getProfile from "@api/profile/getProfile";
import { useEffect, useState } from "react";

export default function ProfileModal({ id }) {
  const [profile, setProfile] = useState(null);
  const [pageNum, setPageNum] = useState(1);

  const postsPerPage = 4;

  const posts = profile?.posts ?? [];
  const startIndex = (pageNum - 1) * postsPerPage;
  const currentPosts = posts.slice(startIndex, startIndex + postsPerPage);

  useEffect(() => {
    async function fetchProfile() {
      try {
        const data = await getProfile(id);
        setProfile(data);
      } catch (error) {
        console.error("프로필 조회 실패:", error);
      }
    }
    fetchProfile();
  }, [id]);

  if (!profile) return <p>로딩 중...</p>;
  return (
    <ModalContainer>
      <Name>{profile.nickname}</Name>
      <List>
        {currentPosts.map((post) => (
          <MyPagePost
            key={post.id}
            id={post.id}
            title={post.title}
            onClick={() => navigate(`/post/${post.id}`)}
          />
        ))}
        {posts.length < 3 ? null : <img src={NextImage} alt="다음" />}
      </List>
      <p>{profile.major}</p>
    </ModalContainer>
  );
}

const ModalContainer = styled.div`
  position: fixed;
  inset: 0;
  width: 300px;
  height: 500px;
`;

const Name = styled.h2``;

const List = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 28px;
  margin-bottom: 52px;
  width: 100%;
`;
