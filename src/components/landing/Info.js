import React from "react";
import styled from "styled-components";
import Image from "next/image";

const InfoContainer = styled.section`
  padding: 2rem 2rem;
  background: #0e0e0e;
  min-height: 40vh;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;

  @media (max-width: 768px) {
    padding: 1.5rem 1rem;
    min-height: 40vh;
  }
`;

const ContentWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 4rem;
  max-width: 1200px;
  width: 100%;
  position: relative;
  z-index: 2;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 2rem;
  }
`;

const LeftContent = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2rem;
  max-width: 500px;

  @media (max-width: 768px) {
    max-width: 100%;
    text-align: center;
  }
`;

const MainHeadline = styled.h2`
  font-family: "Fjalla One", Arial, sans-serif;
  font-size: 3rem;
  font-weight: 400;
  color: white;
  margin: 0;
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 2.2rem;
  }
`;

const ButtonContainer = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    justify-content: center;
  }
`;

const PrimaryButton = styled.button`
  font-family: "Fjalla One", Arial, sans-serif;
  padding: 1rem 2rem;
  background: red;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 400;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(255, 0, 0, 0.3);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(255, 0, 0, 0.4);
    background: #cc0000;
  }

  @media (max-width: 768px) {
    width: 100%;
    max-width: 250px;
  }
`;

const SecondaryButton = styled.button`
  font-family: "Fjalla One", Arial, sans-serif;
  padding: 1rem 2rem;
  background: transparent;
  color: white;
  border: 2px solid white;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 400;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    background: white;
    color: black;
  }

  @media (max-width: 768px) {
    width: 100%;
    max-width: 250px;
  }
`;

const RightContent = styled.div`
  flex: 1;
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 300px;

  @media (max-width: 768px) {
    min-height: 250px;
  }
`;

const ProductImage = styled.div`
  position: relative;
  width: 100%;
  max-width: 400px;
  height: 400px;

  @media (max-width: 768px) {
    max-width: 250px;
    height: 250px;
  }
`;

const ImageElement = styled(Image)`
  object-fit: contain;
  object-position: center;
`;

function Info() {
  return (
    <InfoContainer id="info">
      <ContentWrapper>
        <LeftContent>
          <MainHeadline>Premium Materials in Every Roll</MainHeadline>
          <ButtonContainer>
            <PrimaryButton>Shop Premium Tapes</PrimaryButton>
            <SecondaryButton>Shop All Products</SecondaryButton>
          </ButtonContainer>
        </LeftContent>

        <RightContent>
          <ProductImage>
            <ImageElement src="/images/info11.png" alt="BOB Industries Premium Tape" fill priority />
          </ProductImage>
        </RightContent>
      </ContentWrapper>
    </InfoContainer>
  );
}

export default Info;
