import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from '@emotion/styled';

const Container = styled.div`
  max-width: 454px;
  width: 100%;
  margin: 0 auto;
  padding: 16px;
  box-sizing: border-box;
  background: #ffffff;
  border-radius: 10px;
  box-shadow: 0 6px 18px rgba(33,53,71,0.06);
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const ImageUpload = styled.div`
  border: 2px dashed #90c990;
  border-radius: 8px;
  padding: 20px;
  text-align: center;
  cursor: pointer;
  
  &:hover {
    background-color: #f0f8f0;
  }
  
  img {
    max-width: 100%;
    max-height: 300px;
    margin-top: 10px;
  }
`;

const DateInputs = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;

  @media (min-width: 768px) {
    gap: 10px;
  }
`;

const Input = styled.input`
  padding: 12px 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
  width: 100%;
  font-size: 16px; // 모바일에서 input zoom 방지
`;

const Button = styled.button`
  background-color: #90c990;
  color: white;
  padding: 12px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
  
  &:hover {
    background-color: #70b970;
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
    if (!file) return;

    // Compress image before storing (to avoid localStorage quota exceeded)
    const compressImage = (file, maxWidth = 800, quality = 0.7) => {
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = () => {
          const img = new Image();
          img.onload = () => {
            const canvas = document.createElement('canvas');
            const scale = Math.min(1, maxWidth / img.width);
            canvas.width = Math.round(img.width * scale);
            canvas.height = Math.round(img.height * scale);
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            try {
              const dataUrl = canvas.toDataURL('image/jpeg', quality);
              resolve(dataUrl);
            } catch {
              // fallback to original data
              resolve(reader.result);
            }
          };
          img.onerror = () => resolve(reader.result);
          img.src = reader.result;
        };
        reader.onerror = () => resolve(null);
        reader.readAsDataURL(file);
      });
    };

    (async () => {
      const compressed = await compressImage(file);
      if (compressed) setImage(compressed);
    })();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      const regYear = String(year);
      const regMonth = String(month).padStart(2, '0');
      const regDay = String(day).padStart(2, '0');

      const plantData = {
        id: Date.now(),
        image,
        registeredDate: `${regYear}-${regMonth}-${regDay}`,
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
      try {
        localStorage.setItem('plants', JSON.stringify([...existingPlants, plantData]));
        console.log('Plant saved', plantData);
      } catch (err) {
        // QuotaExceededError: try to save without image (fallback)
        console.warn('Saving with image failed, attempting without image:', err);
        const plantWithoutImage = { ...plantData, image: null };
        try {
          localStorage.setItem('plants', JSON.stringify([...existingPlants, plantWithoutImage]));
          console.log('Plant saved without image', plantWithoutImage);
          alert('이미지가 너무 커서 저장되지 않았습니다. 등록은 완료되었고 이미지 없이 저장되었습니다.');
        } catch (err2) {
          console.error('Saving even without image failed:', err2);
          alert('저장에 실패했습니다. 저장공간을 비우거나 브라우저 설정을 확인하세요.');
          return;
        }
      }

      // 내 농장 페이지로 이동
      navigate('/farm');
      // 라우터가 동작하지 않는 환경을 대비한 폴백
      setTimeout(() => {
        if (window.location.pathname !== '/farm') window.location.href = '/farm';
      }, 150);
    } catch (err) {
      console.error('Error during register:', err);
      alert('등록 중 오류가 발생했습니다. 콘솔을 확인하세요.');
    }
  };

  return (
    <Container>
      <h1>새로운 식물 등록하기</h1>
      <Form onSubmit={handleSubmit}>
        <ImageUpload>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            style={{ display: 'none' }}
            id="imageInput"
          />
          <label htmlFor="imageInput">
            {image ? (
              <img src={image} alt="Selected plant" />
            ) : (
              <p>클릭하여 식물 사진 업로드</p>
            )}
          </label>
        </ImageUpload>

        <DateInputs>
          <Input
            type="number"
            placeholder="연도"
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

        <Button type="submit">등록하기</Button>
      </Form>
    </Container>
  );
};

export default PlantRegister;