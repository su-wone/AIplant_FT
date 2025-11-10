import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from '@emotion/styled';

const Container = styled.div`
  width: 100%;
  margin: 0 auto;
  padding: 24px 16px;
  box-sizing: border-box;
  background-color: #ffffff;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;

  @media (min-width: 768px) {
    padding: 32px 24px;
    max-width: 600px;
  }
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 32px;
  width: 100%;
  max-width: 400px;
`;

const Title = styled.h1`
  font-size: 22px;
  color: #333;
  margin-bottom: 8px;
  word-break: keep-all;

  @media (min-width: 768px) {
    font-size: 24px;
  }
`;

const Subtitle = styled.p`
  font-size: 15px;
  color: #666;
  margin: 0;
  word-break: keep-all;

  @media (min-width: 768px) {
    font-size: 16px;
  }
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;
  max-width: 400px;
`;

const ImageUploadContainer = styled.div`
  width: 100%;
`;

const UploadLabel = styled.label`
  display: block;
  font-size: 14px;
  color: #333;
  margin-bottom: 8px;
  font-weight: 500;
`;

const UploadWrapper = styled.div`
  display: flex;
  gap: 8px;
  width: 100%;
`;

const FileInput = styled.input`
  flex: 1;
  min-width: 0; // flex-basis 버그 수정
  padding: 12px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  font-size: 14px;
  color: #333;
  background-color: #fafafa;
  
  &::placeholder {
    color: #999;
  }
  
  &:focus {
    outline: none;
    border-color: #90c990;
    background-color: #ffffff;
  }
`;

const UploadButton = styled.button`
  background-color: #90c990;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 12px 20px;
  cursor: pointer;
  font-size: 14px;
  min-height: 44px;
  white-space: nowrap;
  font-weight: 500;
  
  &:hover {
    background-color: #7ab97a;
  }

  &:active {
    transform: translateY(1px);
  }
`;

const ImagePreview = styled.div`
  margin-top: 16px;
  width: 100%;
  
  img {
    width: 100%;
    height: 200px;
    object-fit: cover;
    border-radius: 12px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }
`;

const DateSection = styled.div`
  width: 100%;
`;

const DateLabel = styled.label`
  display: block;
  font-size: 14px;
  color: #333;
  margin-bottom: 8px;
  font-weight: 500;
`;

const DateInputs = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  margin-bottom: 16px;
  width: 100%;

  @media (min-width: 768px) {
    gap: 10px;
  }
`;

const Input = styled.input`
  padding: 12px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  width: 100%;
  font-size: 15px;
  background-color: #fafafa;
  color: #333;
  
  &::placeholder {
    color: #999;
  }
  
  &:focus {
    outline: none;
    border-color: #90c990;
    background-color: #ffffff;
  }
`;

const ButtonContainer = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-top: 32px;
  width: 100%;
`;

const Button = styled.button`
  background-color: #90c990;
  color: white;
  padding: 12px 36px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 16px;
  min-height: 48px;
  font-weight: 500;
  
  &:hover {
    background-color: #7ab97a;
  }

  &:active {
    transform: translateY(1px);
  }

  @media (max-width: 767px) {
    width: 100%; // 모바일에서는 전체 너비로
  }
`;

const PlantRegister = () => {
  const navigate = useNavigate();
  const [image, setImage] = useState(null);
  const [year, setYear] = useState('');
  const [month, setMonth] = useState('');
  const [day, setDay] = useState('');

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const plantData = {
      id: Date.now(),
      image,
      registeredDate: `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`,
      wateringDay: 14, // 초기 물주기 D-14
      lastWatered: new Date().toISOString(),
    };

    // localStorage에서 기존 데이터 가져오기
    const existingPlants = JSON.parse(localStorage.getItem('plants') || '[]');
    
    // 최대 6개까지만 저장
    if (existingPlants.length >= 6) {
      alert('최대 6개의 식물만 등록할 수 있습니다.');
      return;
    }

    // 새 데이터 추가 및 저장
    localStorage.setItem('plants', JSON.stringify([...existingPlants, plantData]));
    
    // 내 농장 페이지로 이동
    navigate('/farm');
  };

  return (
    <Container>
      <Header>
        <Title>새로운 식물 등록하기</Title>
        <Subtitle>나의 반려식물을 등록해볼까요?</Subtitle>
      </Header>
      
      <Form onSubmit={handleSubmit}>
        <ImageUploadContainer>
          <UploadLabel>사진을 업로드하세요</UploadLabel>
          <UploadWrapper>
            <FileInput
              type="text"
              readOnly
              value={image ? "식물 사진이 선택되었습니다" : ""}
              placeholder="식물 사진을 선택해주세요"
            />
            <UploadButton
              as="label"
              htmlFor="imageInput"
            >
              업로드
            </UploadButton>
          </UploadWrapper>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            style={{ display: 'none' }}
            id="imageInput"
          />
          {image && (
            <ImagePreview>
              <img src={image} alt="Selected plant" />
            </ImagePreview>
          )}
        </ImageUploadContainer>

        <DateSection>
          <DateLabel>등록 날짜를 입력해주세요</DateLabel>
          <DateInputs>
            <Input
              type="number"
              placeholder="년도"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              min="2000"
              max="2100"
              required
            />
            <Input
              type="number"
              placeholder="월"
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              min="1"
              max="12"
              required
            />
            <Input
              type="number"
              placeholder="일"
              value={day}
              onChange={(e) => setDay(e.target.value)}
              min="1"
              max="31"
              required
            />
          </DateInputs>
          <ButtonContainer>
            <Button type="submit">등록하기</Button>
          </ButtonContainer>
        </DateSection>
      </Form>
    </Container>
  );
};

export default PlantRegister;