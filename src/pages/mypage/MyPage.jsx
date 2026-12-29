import styled from "@emotion/styled";
import Header from "@components/Header";
import MyPagePost from "@components/MyPagePost";
import MyPageTempletes from "@components/mypageTemplete";
import getMyPage from "@api/profile/getMypage";
import UpdateModal from "@components/UpdateModal";

import ProfileImage from "@assets/profile.svg";
import NextImage from "@assets/next.svg";

import { useState, useEffect } from "react";

export default function MyPage() {
  const [pageNum, setPageNum] = useState(1);
  const [profile, setProfile] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  const postsPerPage = 4;

  const posts = profile?.posts ?? [];
  const templates = profile?.template ?? [];

  const startIndex = (pageNum - 1) * postsPerPage;
  const currentPosts = posts.slice(startIndex, startIndex + postsPerPage);
  const currentTemplates = templates.slice(
    Math.max(0, startIndex - 1),
    startIndex + postsPerPage - 1,
  );

  const fetchProfile = async () => {
    try {
      const data = await getMyPage();

      setProfile(data);
    } catch (error) {
      console.error("마이페이지 조회 실패:", error);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  if (!profile) return <p>로딩 중 ...</p>;
  return (
    <PageWrapper>
      <HeaderStyle>
        <Header />
      </HeaderStyle>

      <Container>
        <MainTitle>마이페이지</MainTitle>

        <ProfileSection>
          <Avatar src={ProfileImage} alt="프로필" />
          <UserInfo>
            <UserName>{profile.name}</UserName>
            <UserMeta>
              <UserId>{profile.nickname}</UserId>
              <Divider />
              <Badge>{profile.majors?.join(", ")}</Badge>
            </UserMeta>
          </UserInfo>
        </ProfileSection>

        <Section>
          <SectionTitle>내 게시글</SectionTitle>
        </Section>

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

        <Section>
          <SectionTitle>내 템플릿</SectionTitle>
        </Section>

        <List>
          {currentTemplates.map((template) => (
            <MyPageTempletes
              key={template.id}
              title={template.title}
              Text={template.description}
            />
          ))}
        </List>

        {isOpen && (
          <UpdateModal
            onClose={() => setIsOpen(false)}
            profile={profile}
            onUpdated={fetchProfile}
          />
        )}

        <BottomButtonGroup>
          <ActionButton $variant="primary" onClick={() => setIsOpen(true)}>
            수정하기
          </ActionButton>
          <ActionButton $variant="dark">로그아웃</ActionButton>
        </BottomButtonGroup>
      </Container>
    </PageWrapper>
  );
}

const HeaderStyle = styled.div`
  background-color: #fce7e3;
`;

const EmptyState = styled.h1`
  text-align: center;
  color: gray;
`;

// 전체 페이지
const PageWrapper = styled.div`
  width: 100vw;
  min-height: 100vh;
  background-color: #ffffff;
`;

// 페이지 내용 영역
const Container = styled.div`
  max-width: 900px;
  margin: 0 auto;
  padding: 40px 20px;
`;

// 마이페이지 제목
const MainTitle = styled.h1`
  font-size: 1.75rem;
  font-weight: 800;
  color: #111;
  margin-bottom: 32px;
`;

// 프로필 영역
const ProfileSection = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 40px;
`;

// 프로필 이미지
const Avatar = styled.img`
  width: 56px;
  height: 56px;
  border-radius: 50%;
`;

// 사용자 정보
const UserInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

// 사용자 이름
const UserName = styled.span`
  font-size: 1.15rem;
  font-weight: 700;
  color: #222;
`;

// 사용자 추가 정보
const UserMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

// 사용자 아이디
const UserId = styled.span`
  font-size: 0.9rem;
  color: #888;
`;

// 구분선
const Divider = styled.span`
  width: 1px;
  height: 12px;
  background-color: #ddd;
`;

// 직무 배지
const Badge = styled.span`
  font-size: 0.75rem;
  color: #ff6b6b;
  border: 1px solid #ffb3b3;
  padding: 2px 10px;
  border-radius: 12px;
  background-color: #fff0f0;
`;

// 섹션 영역
const Section = styled.section`
  margin-bottom: 20px;
`;

// 섹션 제목
const SectionTitle = styled.h2`
  font-size: 1.1rem;
  font-weight: 700;
  color: #222;
  margin-bottom: 16px;
`;

// 게시글 목록
const List = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 28px;
  margin-bottom: 52px;
  width: 100%;
`;

// 하단 버튼 영역
const BottomButtonGroup = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 16px;
  margin-top: 200px;
`;

// 하단 버튼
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
