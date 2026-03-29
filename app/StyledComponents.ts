import styled from "styled-components";

export const Container = styled.section`
  width: 100%;
  max-width: 520px;
  margin: 2rem auto;
  padding: 2rem 1.75rem;
  border-radius: 16px;
  border: 1px solid #e8e8e8;
  font-family: 'Poppins', sans-serif;
  background: #fff;
  box-shadow: 0 10px 30px rgba(0,0,0,0.08);
`;

export const Title = styled.h2`
  text-align: center;
  letter-spacing: 3px;
  font-weight: 600;
  color: #cfcfcf;
  margin-bottom: 0.75rem;
`;

export const StarsRow = styled.div`
  display: flex;
  justify-content: center;
  margin: 0.5rem 0 0.75rem;
`;

export const Score = styled.p`
  text-align: center;
  margin: 0.25rem 0;
  font-size: 1.1rem;
  color: #777;
`;

export const Provider = styled.div`
  text-align: center;
  font-size: 0.95rem;
  color: #666;
  margin-bottom: 1rem;

  strong {
    font-weight: 600;
    margin-left: 4px;
  }
`;

export const Bars = styled.div`
  margin-top: 1.25rem;
`;

export const Row = styled.div`
  display: grid;
  grid-template-columns: 24px 1fr 50px;
  align-items: center;
  gap: 0.75rem;
  margin: 0.4rem 0;
  font-size: 0.95rem;
  color: #aaa;
`;

export const BarTrack = styled.div`
  height: 10px;
  background: #eee;
  border-radius: 999px;
  overflow: hidden;
`;

export const BarFill = styled.div<{ width: number }>`
  height: 100%;
  background: #f5b301;
  width: ${props => props.width}%;
  border-radius: 999px;
  transition: width 0.4s ease;
`;

export const StarBox = styled.div`
  position: relative;
  width: 40px;
  height: 40px;
  border-radius: 8px;
  background: #eee;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const StarBoxFill = styled.div<{ width: number }>`
  position: absolute;
  left: 0;
  top: 0;
  height: 100%;
  width: ${props => props.width}%;
  background: #f5b301;
  transition: width 0.3s ease;
`;

export const StarIcon = styled.div`
  position: relative;
  width: 70%;
  height: 70%;
  background: white; /* acts like a cutout visually */
  clip-path: polygon(
    50% 0%, 61% 35%, 98% 35%,
    68% 57%, 79% 91%, 50% 70%,
    21% 91%, 32% 57%, 2% 35%, 39% 35%
  );
  z-index: 1;
`;