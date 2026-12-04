import React, { useState } from "react";
import styled from "@emotion/styled";

export default function MajorSelectGrid() {
  const [selectedMajor, setSelectedMajor] = useState(null);

  const majors = [
    "FE",
    "BE",
    "Design",
    "APP",
    "GAME",
    "security",
    "Embedded",
    "기타",
  ];

  return (
    <Container>
      <Title>전공 선택</Title>
      <GridGroup>
        {majors.map((major) => (
          <PillButton
            key={major}
            $isSelected={selectedMajor === major}
            onClick={() => setSelectedMajor(major)}
          >
            {major}
          </PillButton>
        ))}
      </GridGroup>
    </Container>
  );
}

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
`;

const Title = styled.h3`
  font-size: 1.125rem;
  font-weight: 600;
  color: #333333;
  margin: 0;
`;

const GridGroup = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
`;

const PillButton = styled.button`
  width: 100%;
  height: 48px;
  border-radius: 24px; /* 알약 형태의 라운드 스타일 */
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;

  /* 선택 여부에 따른 스타일 구별 */
  background-color: ${({ $isSelected }) =>
    $isSelected ? "#ffe8e8" : "#f8f9fa"};
  color: ${({ $isSelected }) => ($isSelected ? "#ff5252" : "#c4c4c4")};
  border: ${({ $isSelected }) =>
    $isSelected ? "1.5px solid #ff6b6b" : "1.5px solid transparent"};

  &:hover {
    background-color: ${({ $isSelected }) =>
      $isSelected ? "#ffd8d8" : "#efeef1"};
  }
`;
