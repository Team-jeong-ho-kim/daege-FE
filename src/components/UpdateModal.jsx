import styled from "@emotion/styled";
import { useEffect, useState } from "react";
import updateMyPage from "@api/profile/updateMyPage";
import getProfile from "@api/profile/getProfile";

export default function UpdateModal({ onClose, profile, onUpdated }) {
  const [form, setForm] = useState({
    name: profile.name,
    nickname: profile.nickname,
    majors: profile.majors ?? [],
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async () => {
    try {
      await updateMyPage(form);

      alert("수정되었습니다.");
      await onUpdated();
      onClose();
    } catch (error) {
      console.error("마이페이지 수정 실패:", error);
    }
  };

  return (
    <ModalBackground>
      <ModalContainer onClick={(e) => e.stopPropagation()}>
        <h2>마이페이지 수정</h2>
        <input name="name" onChange={handleChange} placeholder={form.name} />
        <input
          name="nickname"
          onChange={handleChange}
          placeholder={form.nickname}
        />
        <input name="major" onChange={handleChange} placeholder={form.majors} />
        <Btn onClick={onClose}>취소</Btn>
        <Btn onClick={handleSubmit}>저장</Btn>
      </ModalContainer>
    </ModalBackground>
  );
}

const ModalBackground = styled.div``;

const ModalContainer = styled.div`
  position: fixed;
  inset: 0;
  width: 300px;
  height: 500px;
`;

const Name = styled.h2``;

const Btn = styled.button``;
