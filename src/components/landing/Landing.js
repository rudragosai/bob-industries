import React from "react";
import Image from "next/image";
import styled from "styled-components";

// Styled Components
const LandingContainer = styled.div`
  position: relative;
  min-height: 100vh;
  width: 100%;
  overflow: hidden;
`;

const BackgroundImage = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: -2;
`;

const BannerImage = styled(Image)`
  object-fit: cover;
  object-position: center;
`;

const Overlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 255, 255, 0.7) 40%, rgba(255, 255, 255, 0.3) 70%, transparent 100%);
  z-index: -1;
`;

const Content = styled.div`
  position: relative;
  z-index: 1;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  padding: 4rem 2rem;
  text-align: left;
  max-width: 50%;
  margin-left: 0;

  @media (max-width: 1024px) {
    max-width: 60%;
    padding: 3rem 1.5rem;
  }

  @media (max-width: 768px) {
    max-width: 100%;
    align-items: center;
    text-align: center;
    padding: 2rem 1rem;
  }

  @media (max-width: 480px) {
    padding: 1.5rem 0.8rem;
    min-height: 90vh;
  }
`;

const HeroSection = styled.div`
  max-width: 600px;

  @media (max-width: 1024px) {
    max-width: 500px;
  }

  @media (max-width: 768px) {
    max-width: 100%;
  }
`;

const HeroTitle = styled.h1`
  font-family: "Fjalla One", Arial, sans-serif;
  font-size: 4rem;
  font-weight: 400;
  color: white;
  margin-bottom: 1.5rem;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-wrap: wrap;
  align-items: center;

  @media (max-width: 1024px) {
    font-size: 3.2rem;
  }

  @media (max-width: 768px) {
    font-size: 2.5rem;
    justify-content: center;
  }

  @media (max-width: 480px) {
    font-size: 2rem;
    margin-bottom: 1rem;
  }

  span {
    color: red;
  }
`;

const HeroSubtitle = styled.p`
  font-family: "Fjalla One", Arial, sans-serif;
  font-size: 1.5rem;
  color: black;
  margin-bottom: 3rem;
  font-weight: 400;
  line-height: 1.6;

  @media (max-width: 1024px) {
    font-size: 1.3rem;
    margin-bottom: 2.5rem;
  }

  @media (max-width: 768px) {
    font-size: 1.2rem;
    margin-bottom: 2rem;
  }

  @media (max-width: 480px) {
    font-size: 1.1rem;
    margin-bottom: 1.5rem;
    line-height: 1.5;
  }
`;

const CTAButtons = styled.div`
  display: flex;
  gap: 1.5rem;
  justify-content: flex-start;
  flex-wrap: wrap;

  @media (max-width: 1024px) {
    gap: 1.2rem;
  }

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 1rem;
  }

  @media (max-width: 480px) {
    gap: 0.8rem;
  }
`;

const Button = styled.button`
  font-family: "Fjalla One", Arial, sans-serif;
  padding: 1rem 2.5rem;
  border: none;
  border-radius: 50px;
  font-size: 1.1rem;
  font-weight: 400;
  cursor: pointer;
  transition: all 0.3s ease;
  text-transform: uppercase;
  letter-spacing: 0.5px;

  @media (max-width: 1024px) {
    padding: 0.9rem 2rem;
    font-size: 1rem;
  }

  @media (max-width: 768px) {
    width: 100%;
    max-width: 300px;
    padding: 0.8rem 1.8rem;
  }

  @media (max-width: 480px) {
    max-width: 280px;
    padding: 0.7rem 1.5rem;
    font-size: 0.9rem;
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

  @media (max-width: 1024px) {
    padding: 0.9rem 1.8rem;
    font-size: 0.95rem;
  }

  @media (max-width: 768px) {
    width: 100%;
    max-width: 250px;
    padding: 0.8rem 1.6rem;
  }

  @media (max-width: 480px) {
    max-width: 280px;
    padding: 0.7rem 1.4rem;
    font-size: 0.9rem;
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

  @media (max-width: 1024px) {
    padding: 0.9rem 1.8rem;
    font-size: 0.95rem;
  }

  @media (max-width: 768px) {
    width: 100%;
    max-width: 250px;
    padding: 0.8rem 1.6rem;
  }

  @media (max-width: 480px) {
    max-width: 280px;
    padding: 0.7rem 1.4rem;
    font-size: 0.9rem;
  }
`;

function Landing() {
  return (
    <LandingContainer id="home">
      {/* Background Image */}
      <BackgroundImage>
        <BannerImage src="/images/banner3.jpg" alt="Cello Tape Background" fill priority />
        <Overlay />
      </BackgroundImage>

      {/* Content */}
      <Content>
        <HeroSection>
          <HeroTitle>
            <span>P</span>remium Cello Tape
          </HeroTitle>
          <HeroSubtitle>Strong, Reliable, and Perfect for Every Task</HeroSubtitle>
          <CTAButtons>
            <PrimaryButton>Shop Now</PrimaryButton>
            <SecondaryButton>Learn More</SecondaryButton>
          </CTAButtons>
        </HeroSection>
      </Content>
    </LandingContainer>
  );
}

export default Landing;
