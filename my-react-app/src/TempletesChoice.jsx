import styled from "@emotion/styled";

import TempleteSelect from "@components/Templete";
import Header from "@components/header";
import Footer from "@components/Pagination.jsx";

import Back from "@assets/left-arrow.svg";

import { getPosts, getPost, getTempletes } from "./utils/posts.js";

import { useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Templete() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState(null);
  const [pageNum, setPageNum] = useState(1);
  const [templetes, setTempletes] = useState([]);
  const postsPerPage = 6;
  const totalPages = Math.max(
    1,
    Math.ceil((templetes.length + 1) / postsPerPage),
  );
  const startIndex = (pageNum - 1) * postsPerPage;
  const currentPosts = templetes.slice(
    Math.max(0, startIndex - 1),
    startIndex + postsPerPage - 1,
  );
  const location = useLocation();

  useEffect(() => {
    setTempletes(getTempletes());
  }, [location]);
  return (
    <>
      <HeaderStyle>
        <Header />
      </HeaderStyle>
      <BackBtn
        src={Back}
        width="32px"
        height="32px"
        onClick={() => navigate("/", { replace: true })}
      />
      <MainContainer>
        <TitleContainer>
          <Title>내 템플릿</Title>
        </TitleContainer>
        <TempleteContainer>
          {pageNum === 1 && (
            <TempleteSelect
              title="+"
              $active={selected === "new"}
              onClick={() => setSelected(selected === "new" ? null : "new")}
            />
          )}

          {currentPosts.map((templete) => (
            <TempleteSelect
              key={templete.id}
              title={templete.title}
              Text={templete.description}
              $active={selected === String(templete.id)}
              onClick={() => {
                const id = String(templete.id);
                setSelected(selected === id ? null : id);
              }}
            />
          ))}
        </TempleteContainer>
        <Footer
          pageNum={pageNum}
          setPageNum={setPageNum}
          totalPages={totalPages}
        />
      </MainContainer>
      <Align>
        <Btn>
          <SubmitBtn
            onClick={() => {
              if (selected !== null) {
                navigate(`/templete/create/${selected}`);
              } else {
                alert("템플릿을 선택해주세요");
              }
            }}
          >
            다음
          </SubmitBtn>
        </Btn>
      </Align>
    </>
  );
}

const HeaderStyle = styled.div`
  background-color: #fce7e3;
`;

const TempleteContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  justify-content: center;
  align-items: center;
  gap: 16px;
`;

const MainContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
`;
const Title = styled.h1`
  font-size: 2rem;
  font-weight: bold;
`;

const TitleContainer = styled.div`
  display: flex;
  justify-content: flex-start;
  width: 80%;
`;

const BackBtn = styled.img`
  margin: 0 8%;
  padding-top: 24px;
  cursor: pointer;
`;

const Align = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;

const SubmitBtn = styled.button`
  background-color: #eb5757;
  border: none;
  border-radius: 8px;
  padding: 4px;
  width: 4%;
  height: 40px;
  color: white;
  cursor: pointer;
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 5px 5px #ff8181;
  }
`;

const Btn = styled.div`
  display: flex;
  justify-content: flex-end;
  width: 80%;
  margin: 8px;
  margin-top: 40px;
`;
