import React from "react";
import styled from "styled-components";
import Image from "next/image";

const ChoiceContainer = styled.section`
  background: white;
  padding: 9rem 2rem;

  @media (max-width: 1024px) {
    padding: 6rem 1.5rem;
  }

  @media (max-width: 768px) {
    padding: 4rem 1rem;
  }

  @media (max-width: 480px) {
    padding: 3rem 0.8rem;
  }
`;

const ContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
`;

const SectionHeader = styled.div`
  text-align: center;
  max-width: 600px;
`;

const SectionTitle = styled.h2`
  font-family: "Fjalla One", Arial, sans-serif;
  font-size: 3rem;
  font-weight: 400;
  color: #333;
  margin: 0 0 1rem 0;
  text-transform: uppercase;
  letter-spacing: 2px;

  @media (max-width: 1024px) {
    font-size: 2.5rem;
  }

  @media (max-width: 768px) {
    font-size: 2rem;
  }

  @media (max-width: 480px) {
    font-size: 1.6rem;
    letter-spacing: 1px;
  }
`;

const SectionSubtitle = styled.p`
  font-family: "Fjalla One", Arial, sans-serif;
  font-size: 1.2rem;
  color: #666;
  line-height: 1.6;
  margin: 0;

  @media (max-width: 1024px) {
    font-size: 1.1rem;
  }

  @media (max-width: 768px) {
    font-size: 1rem;
  }

  @media (max-width: 480px) {
    font-size: 0.9rem;
    line-height: 1.5;
  }
`;

const ImagesRow = styled.div`
  display: flex;
  gap: 2rem;
  flex-wrap: wrap;
  margin-top: 4rem;
  justify-content: center;

  @media (max-width: 1024px) {
    gap: 1.5rem;
    margin-top: 3rem;
  }

  @media (max-width: 768px) {
    gap: 1rem;
    margin-top: 2.5rem;
  }

  @media (max-width: 480px) {
    gap: 0.8rem;
    margin-top: 2rem;
  }
`;

const ImageContainer = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const ImageElement = styled.img`
  width: 430px;
  height: 600px;
  object-fit: cover;
  border-radius: 12px;

  @media (max-width: 1024px) {
    width: 350px;
    height: 500px;
  }

  @media (max-width: 768px) {
    width: 280px;
    height: 400px;
  }

  @media (max-width: 480px) {
    width: 100%;
    height: 280px;
    border-radius: 8px;
  }
`;

const ImageButton = styled.button`
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  font-family: "Fjalla One", Arial, sans-serif;
  padding: 0.8rem 1.5rem;
  background: white;
  color: black;
  border: none;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 400;
  letter-spacing: 0.5px;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    transform: translateX(-50%) translateY(-2px);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.4);
    background: #f8f9fa;
  }

  @media (max-width: 1024px) {
    padding: 0.7rem 1.2rem;
    font-size: 0.85rem;
    bottom: 15px;
  }

  @media (max-width: 768px) {
    padding: 0.6rem 1rem;
    font-size: 0.8rem;
    bottom: 12px;
  }

  @media (max-width: 480px) {
    padding: 0.5rem 0.8rem;
    font-size: 0.75rem;
    bottom: 10px;
    border-radius: 6px;
  }
`;

function Choice() {
  return (
    <ChoiceContainer>
      <ContentWrapper>
        <SectionHeader>
          <SectionTitle>Choose Your Perfect Tape</SectionTitle>
          <SectionSubtitle>From branding solutions to heavy-duty applications, we have the right tape for every need</SectionSubtitle>
        </SectionHeader>

        <ImagesRow>
          <ImageContainer>
            <ImageElement src="/images/main.png" alt="Tape 1" />
            <ImageButton>Jumbo Rolls</ImageButton>
          </ImageContainer>
          <ImageContainer>
            <ImageElement src="/images/main2.png" alt="Tape 2" />
            <ImageButton>Waterproof</ImageButton>
          </ImageContainer>
          <ImageContainer>
            <ImageElement src="/images/main3.png" alt="Tape 3" />
            <ImageButton>Branding Printed</ImageButton>
          </ImageContainer>
          <ImageContainer>
            <ImageElement src="/images/main4.png" alt="Tape 4" />
            <ImageButton>Custom Printed</ImageButton>
          </ImageContainer>
        </ImagesRow>
      </ContentWrapper>
    </ChoiceContainer>
  );
}

export default Choice;
