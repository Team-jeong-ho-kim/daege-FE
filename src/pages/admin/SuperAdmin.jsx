import React, { useState } from "react";
import styled from "@emotion/styled";
import Post from "@components/SuperPost";
import SuperHeader from "@components/SuperHeader";
import ProfileImage from "@assets/profile.svg";
import LikeImage from "@assets/like.svg";
import LikeFill from "@assets/like-fill.svg";
import commentImage from "@assets/comment.svg";
import nextImage from "@assets/next.svg";

export default function SuperAdmin() {
  const [likeCount, likeSetCount] = useState(0);
  const [commentCount, commentSetCount] = useState(0);

  return (
    <PageWrapper>
      <SuperHeader />

      <Container>
        <MainTitle>슈퍼어드민 페이지</MainTitle>

        <ProfileSection>
          <Avatar src={ProfileImage} alt="프로필" />
          <UserInfo>
            <UserName>김수인</UserName>
            <UserMeta>
              <UserId>suuin</UserId>
              <Divider />
              <Badge>Design</Badge>
            </UserMeta>
          </UserInfo>
        </ProfileSection>

        <Section>
          <SectionTitle>User</SectionTitle>
        </Section>

        <List>
          <Post />
          <Post />
          <Post />
          <Div>
            {" "}
            <img src={nextImage} width="48px" height="48px" color="black"></img>
          </Div>
        </List>

        <Section>
          <SectionTitle>권한 부여</SectionTitle>
        </Section>

        <BottomButtonGroup>
          <ActionButton $variant="primary">수정하기</ActionButton>
          <ActionButton $variant="dark">로그아웃</ActionButton>
        </BottomButtonGroup>
      </Container>
    </PageWrapper>
  );
}

const PageWrapper = styled.div`
  width: 100vw;
  min-height: 100vh;
  background-color: #ffffff;
`;

const Container = styled.div`
  max-width: 900px;
  margin: 0 auto;
  padding: 40px 20px;
`;

const MainTitle = styled.h1`
  font-size: 1.75rem;
  font-weight: 800;
  color: #111;
  margin-bottom: 32px;
`;

const ProfileSection = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 40px;
`;

const Avatar = styled.img`
  width: 56px;
  height: 56px;
  border-radius: 50%;
`;

const UserInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const UserName = styled.span`
  font-size: 1.15rem;
  font-weight: 700;
  color: #222;
`;

const UserMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const UserId = styled.span`
  font-size: 0.9rem;
  color: #888;
`;

const Divider = styled.span`
  width: 1px;
  height: 12px;
  background-color: #ddd;
`;

const Badge = styled.span`
  font-size: 0.75rem;
  color: #ff6b6b;
  border: 1px solid #ffb3b3;
  padding: 2px 10px;
  border-radius: 12px;
  background-color: #fff0f0;
`;

const Section = styled.section`
  margin-bottom: 20px;
`;

const SectionTitle = styled.h2`
  font-size: 1.1rem;
  font-weight: 700;
  color: #222;
  margin-bottom: 16px;
`;

const List = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 28px;
  margin-bottom: 52px;
`;

const CardCarousel = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

const CardList = styled.div`
  display: flex;
  gap: 40px;
`;

const PostCard = styled.div`
  width: 248px;
  height: 128px;
  background-color: #f8f8f8;
  border-radius: 12px;
  padding: 16px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;

const PostDate = styled.span`
  font-size: 0.75rem;
  color: #aaa;
`;

const PostCardTitle = styled.h3`
  font-size: 0.95rem;
  font-weight: 700;
  color: #333;
  margin: 4px 0 0 0;
`;

const PostFooter = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10 px;
  list-style: none;
`;

const StatItem = styled.span`
  font-size: 0.75rem;
  color: #888;
`;

const ArrowButton = styled.button`
  background: none;
  border: none;
  font-size: 1.2rem;
  color: #ccc;
  cursor: pointer;
  padding: 8px;
`;

const BottomButtonGroup = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 16px;
  margin-top: 200px;
`;

const ActionButton = styled.button`
  padding: 8px 18px;
  border-radius: 8px;
  font-size: 0.85rem;
  font-weight: 600;
  border: none;
  cursor: pointer;
  background-color: ${({ $variant }) =>
    $variant === "primary" ? "#ff7676" : "#111"};
  color: #fff;
`;

const Div = styled.div`
  cursor: pointer;
`;
