import React, { useState, useEffect } from 'react';
import styled from '@emotion/styled';

const Container = styled.div`
  width: 100%;
  margin: 0 auto;
  padding: 16px;
  box-sizing: border-box;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-top: 16px;

  @media (min-width: 768px) {
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
  }
`;

const Card = styled.div`
  background: white;
  border-radius: 8px;
  padding: 12px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  position: relative;
  height: 250px;
  display: flex;
  flex-direction: column;

  @media (min-width: 768px) {
    height: 300px;
    padding: 15px;
  }
`;

const PlantImage = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 4px;
`;

const PlaceholderCard = styled(Card)`
  border: 2px dashed #ccc;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #999;
`;

const DayCounter = styled.div`
  position: absolute;
  top: 10px;
  right: 10px;
  background: rgba(255, 255, 255, 0.9);
  padding: 5px 10px;
  border-radius: 4px;
  font-weight: bold;
`;

const DeleteButton = styled.button`
  position: absolute;
  top: 12px;
  left: 12px;
  background: #ff6b6b;
  color: white;
  border: 2px solid rgba(255,255,255,0.9);
  width: 28px;
  height: 28px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 2px 6px rgba(0,0,0,0.12);
  z-index: 3;
  padding: 0;

  &:hover {
    background: #ff4b4b;
  }
`;

const ButtonContainer = styled.div`
  display: flex;
  gap: 8px;
  margin-top: auto;
  
  @media (min-width: 768px) {
    gap: 10px;
  }
`;

const IconButton = styled.button`
  background: ${props => props.variant === 'water' ? 
    (props.isOverdue ? '#ff6b6b' : '#90c990') : '#90c990'};
  color: white;
  border: none;
  border-radius: 4px;
  padding: 8px;
  cursor: pointer;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  font-size: 14px;
  min-height: 44px; // 모바일 터치 영역 확보

  &:hover {
    background: ${props => props.variant === 'water' ? 
      (props.isOverdue ? '#ff5252' : '#70b970') : '#70b970'};
  }

  svg {
    width: 20px;
    height: 20px;
  }
`;

const CameraIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
    <circle cx="12" cy="13" r="4"/>
  </svg>
);

const WaterIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>
  </svg>
);

const MyFarm = () => {
  const [plants, setPlants] = useState([]);

  useEffect(() => {
    const loadPlants = () => {
      const savedPlants = JSON.parse(localStorage.getItem('plants') || '[]');
      setPlants(savedPlants);
    };

    loadPlants();
    // 1초마다 날짜 업데이트
    const interval = setInterval(loadPlants, 1000);
    return () => clearInterval(interval);
  }, []);

  const calculateDays = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    const diffTime = Math.abs(today - date);
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const handleDelete = (index) => {
    if (!window.confirm('정말 이 식물을 삭제하시겠습니까?')) return;
    const updated = [...plants];
    updated.splice(index, 1);
    setPlants(updated);
    localStorage.setItem('plants', JSON.stringify(updated));
  };

  const handleWatering = (index) => {
    const updatedPlants = [...plants];
    updatedPlants[index] = {
      ...updatedPlants[index],
      wateringDay: 14,
      lastWatered: new Date().toISOString(),
    };
    setPlants(updatedPlants);
    localStorage.setItem('plants', JSON.stringify(updatedPlants));
  };

  const renderCards = () => {
    const cards = [];
    for (let i = 0; i < 6; i++) {
      if (i < plants.length) {
        const plant = plants[i];
        const daysFromRegister = calculateDays(plant.registeredDate);
        const daysFromWatering = calculateDays(plant.lastWatered);
        const wateringDaysLeft = plant.wateringDay - daysFromWatering;
        const isOverdue = wateringDaysLeft < 0;

        cards.push(
          <Card key={i}>
            <DeleteButton onClick={() => handleDelete(i)}>×</DeleteButton>
            <DayCounter>D+{daysFromRegister}</DayCounter>
            <PlantImage src={plant.image} alt="Plant" />
            <ButtonContainer>
              <IconButton>
                <CameraIcon />
                사진찍기
              </IconButton>
              <IconButton
                variant="water"
                isOverdue={isOverdue}
                onClick={() => handleWatering(i)}
              >
                <WaterIcon />
                {isOverdue ? `D+${Math.abs(wateringDaysLeft)}` : `D-${wateringDaysLeft}`}
              </IconButton>
            </ButtonContainer>
          </Card>
        );
      } else {
        cards.push(
          <PlaceholderCard key={i}>
            <p>빈 칸</p>
          </PlaceholderCard>
        );
      }
    }
    return cards;
  };

  const Title = styled.h1`
    text-align: center;
    margin: 8px 0 0;
    font-size: 20px;
    color: #213547;
  `;

  return (
    <Container>
      <Title>내 농장</Title>
      <Grid>
        {renderCards()}
      </Grid>
    </Container>
  );
};

export default MyFarm;