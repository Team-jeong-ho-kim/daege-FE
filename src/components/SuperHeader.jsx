import React from "react";
import styled from "@emotion/styled";
import { useNavigate } from "react-router-dom";
import Logo from "@assets/logo.png";
import Profile from "@assets/profile.svg";

export default function SuperHeader() {
  const navigate = useNavigate();

  return (
    <HeaderStyle>
      <Align onClick={() => navigate("/")}>
        <img src={Logo} alt="로고" width="40" height="40" />
        <LogoText>대게</LogoText>
      </Align>
      <Align onClick={() => navigate("/mypage")}>
        <ProfileIcon src={Profile} alt="profile" />
        <MyPageText>슈퍼어드민 페이지</MyPageText>
      </Align>
    </HeaderStyle>
  );
}

const HeaderStyle = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 120px;
  background-color: #fce7e3;
`;

const Align = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
`;

const LogoText = styled.span`
  font-size: 1.25rem;
  font-weight: 800;
  color: #111;
`;

const ProfileIcon = styled.img`
  width: 36px;
  height: 36px;
  border-radius: 50%;
`;

const MyPageText = styled.span`
  font-size: 0.95rem;
  font-weight: 600;
  color: #333;
`;
