import styled from "@emotion/styled";

import Templete from "@components/Templete";
import Header from "@components/header";
import Footer from "@components/Pagination.jsx";

import Back from "@assets/left-arrow.svg";

import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { getTempletes } from "@utils/posts.js";

export default function TempleteSelect() {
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

  useEffect(() => {
    setTempletes(getTempletes());
  }, []);

  return (
    <>
      <HeaderStyle>
        <Header />
      </HeaderStyle>
      <BackBtn
        src={Back}
        width="32px"
        height="32px"
        onClick={() => navigate("/home", { replace: true })}
      />
      <MainContainer>
        <TitleContainer>
          <Title>템플릿 선택을 선택해주세요</Title>
        </TitleContainer>
        <TempleteContainer>
          <Templete
            title="기본 템플릿"
            Text="빈 입력창입니다."
            $active={selected === 1}
            onClick={() => setSelected(selected === 1 ? null : 1)}
          ></Templete>
          <Templete
            title="교시별 템플릿"
            Text="8,9,10교시로 나누어져있습니다."
            $active={selected === 2}
            onClick={() => setSelected(selected === 2 ? null : 2)}
          ></Templete>
          <Templete
            title="질문답 템플릿"
            Text="질문 후 답을 하는 형식으로 나누어져있습니다."
            $active={selected === 3}
            onClick={() => setSelected(selected === 3 ? null : 3)}
          ></Templete>
          {currentPosts.map((templete) => (
            <Templete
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
                navigate(`/post/create/${selected}`, {
                  state: { selected },
                });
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
