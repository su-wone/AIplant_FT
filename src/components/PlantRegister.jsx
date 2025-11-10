import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from '@emotion/styled';

const Container = styled.div`
  width: 100%;
  margin: 0;
  padding: 18px;
  box-sizing: border-box;
  background: #ffffff;
  border-radius: 0;
  box-shadow: none;
  border: none;

  @media (min-width: 540px) {
    max-width: 540px;
    margin: 12px auto;
    padding: 14px 16px 20px;
    border-radius: 12px;
    box-shadow: 0 8px 24px rgba(33,53,71,0.07);
    border: 1px solid rgba(33,53,71,0.03);
  }
`;

const PhoneShell = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background: #f2f4f6;
  padding: 20px;

  @media (max-width: 540px) {
    background: transparent;
    padding: 0;
    min-height: auto;
  }
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

const UploadRow = styled.div`
  display: flex;
  gap: 10px;
  align-items: center;
  padding: 8px;
  border-radius: 8px;
  background: linear-gradient(180deg, #f9fff9 0%, #f4fff4 100%);
  border: 1px solid #e6f3e6;

  @media (max-width: 480px) {
    flex-direction: column;
    align-items: stretch;
    padding: 8px 6px;
  }
`;


const PreviewWrapper = styled.div`
  margin-top: 12px;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 6px 16px rgba(33,53,71,0.06);
  margin-top: 8px;
`;

const PreviewImage = styled.img`
  width: 100%;
  height: auto;
  display: block;
`;

const DateInputs = styled.div`
  display: flex;
  gap: 8px;

  & > input {
    flex: 1 1 0;
    min-width: 0;
  }

  @media (max-width: 420px) {
    flex-direction: column;
    gap: 10px;
  }
`;

const Input = styled.input`
  padding: 12px 10px;
  border: 1px solid #e6e6e6;
  border-radius: 8px;
  width: 100%;
  font-size: 16px; // 모바일에서 input zoom 방지
  background: #fff;
  transition: border-color 120ms ease, box-shadow 120ms ease;

  &:focus {
    outline: none;
    border-color: #90c990;
    box-shadow: 0 4px 12px rgba(144,201,144,0.12);
  }

  @media (max-width: 420px) {
    padding: 14px 12px;
    font-size: 17px;
  }
  min-width: 0;
`;

const Button = styled.button`
  background-color: #2ea44f;
  color: white;
  padding: 12px 18px;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  font-size: 16px;
  font-weight: 600;
  box-shadow: 0 8px 20px rgba(46,164,79,0.12);
  transition: transform 90ms ease, box-shadow 120ms ease;

  &:hover { transform: translateY(-1px); box-shadow: 0 10px 24px rgba(46,164,79,0.14); }

  @media (max-width: 480px) {
    width: 100%;
    padding: 14px 16px;
  }
`;

const UploadTextInput = styled(Input)`
  background: #ffffff;
  border: 1px dashed #dfeee0;
  cursor: pointer;
  flex: 1 1 auto;
`;

const UploadButton = styled(Button)`
  background-color: #8dd06f;
  padding: 10px 14px;
  border-radius: 8px;
  font-weight: 600;
  box-shadow: none;
  min-width: 110px;

  @media (max-width: 480px) {
    width: 100%;
    min-width: 0;
  }

  &:hover { background-color: #6fbe4a; }
`;

const Title = styled.h1`
  text-align: center;
  margin: 4px 0 6px;
  font-size: 22px;
  color: #0f1720;
  font-weight: 700;
  letter-spacing: -0.02em;
`;

const Subtitle = styled.p`
  text-align: center;
  margin: 0 0 16px;
  color: #6b7780;
  font-size: 14px;
`;

const Label = styled.p`
  margin: 0 0 8px;
  color: #526169;
  font-size: 13px;
`;

/* HelperText removed per user request */

const FooterRow = styled.div`
  display: flex;
  justify-content: flex-end;
`;

const PlantRegister = () => {
  const navigate = useNavigate();
  // show uploaded image only (no default sample)
  const [image, setImage] = useState(null);
  const [fileName, setFileName] = useState('');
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
      setFileName(file.name);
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
    <PhoneShell>
      <Container>
        <Title>새로운 식물 등록하기</Title>
        <Subtitle>나의 반려식물을 등록해볼까요?</Subtitle>
        <Form onSubmit={handleSubmit}>
        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          style={{ display: 'none' }}
          id="imageInput"
        />

        <Label>사진을 업로드하세요</Label>
        <UploadRow>
          <UploadTextInput
            type="text"
            placeholder="사진을 업로드하세요."
            value={fileName}
            readOnly
            onClick={() => document.getElementById('imageInput')?.click()}
          />
          <UploadButton type="button" onClick={() => document.getElementById('imageInput')?.click()}>
            업로드
          </UploadButton>
        </UploadRow>

        {image && (
          <PreviewWrapper>
            <PreviewImage src={image} alt="Selected plant" />
          </PreviewWrapper>
        )}

        <Label>등록 날짜를 입력해주세요</Label>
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

        <FooterRow>
          <Button type="submit">등록하기</Button>
        </FooterRow>
        </Form>
      </Container>
    </PhoneShell>
  );
};

export default PlantRegister;