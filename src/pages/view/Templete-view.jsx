import styled from "@emotion/styled";

import Header from "@components/header.jsx";

import Profile from "@assets/profile.svg";
import Back from "@assets/left-arrow.svg";

import { useNavigate, useParams } from "react-router-dom";

export default function Templeteview() {
  const { id } = useParams();
  const navigate = useNavigate();
  const templetes = JSON.parse(localStorage.getItem("templetes")) || [];
  const templete = templetes.find((item) => String(item.id) === id);

  useEffect(() => {
    if (!templete) {
      navigate("/templete", { replace: true });
    }
  }, [templete, navigate]);

  if (!templete) return null;

  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <>
      <HeaderStyle>
        <Header />
      </HeaderStyle>

      <BackBtn
        src={Back}
        onClick={() => navigate("/home", { replace: true })}
      />

      <ProfileContainer>
        <li style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <img src={Profile} />
          <Info>
            <Name>
              <span>{user.name}</span>
              <Major>{user.major}</Major>
            </Name>
          </Info>
        </li>
      </ProfileContainer>

      <BorderLine />
      <Container>
        <Align>
          <ContentContainer>
            {(Array.isArray(templete.contents) ? templete.contents : []).map(
              (content, index) => (
                <Content key={index}>
                  <h1 style={{ color: "#eb5757" }}>{content.title}</h1>
                  <p style={{ wordBreak: "break-all" }}>{content.value}</p>
                </Content>
              ),
            )}
          </ContentContainer>
        </Align>
      </Container>
    </>
  );
}

const HeaderStyle = styled.div`
  background-color: #fce7e3;
`;

const BackBtn = styled.img`
  width: 32px;
  height: 32px;
  cursor: pointer;
  margin: 0 8%;
  padding-top: 24px;
`;

const ProfileContainer = styled.div`
  margin: 0 auto;
  width: 70%;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  padding: 12px;
  gap: 16px;
  justify-content: space-between;
  list-style: none;
`;

const Info = styled.div`
  display: flex;
  flex-direction: column;
`;

const Name = styled.div`
  display: flex;
  gap: 8px;
`;

const Major = styled.span`
  color: #eb5757;
`;

const BorderLine = styled.hr`
  width: 70%;
`;

const Container = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
  margin: 20px;
`;

const Align = styled.div`
  width: 70%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`;

const ContentContainer = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
`;

const Content = styled.div`
  margin-bottom: 24px;

  h3 {
    margin-bottom: 8px;
  }

  p {
    white-space: pre-wrap;
  }
`;
