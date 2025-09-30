import React from "react";
import styled from "styled-components";
import Image from "next/image";

const AboutContainer = styled.section`
  padding: 4rem 2rem;
  background: #f8f9fa;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;

  @media (max-width: 768px) {
    padding: 2rem 1rem;
    min-height: 80vh;
  }
`;

const ContentWrapper = styled.div`
  max-width: 1200px;
  width: 100%;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
  position: relative;
  z-index: 2;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
    text-align: center;
  }
`;

const LeftContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

const SectionTitle = styled.h2`
  font-family: "Fjalla One", Arial, sans-serif;
  font-size: 3rem;
  font-weight: 400;
  color: #333;
  margin: 0;
  line-height: 1.2;
  text-transform: uppercase;
  letter-spacing: 2px;

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const SectionSubtitle = styled.p`
  font-family: "Fjalla One", Arial, sans-serif;
  font-size: 1.2rem;
  color: #666;
  line-height: 1.6;
  margin: 0;

  @media (max-width: 768px) {
    font-size: 1.1rem;
  }
`;

const FeaturesList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 1rem;
`;

const FeatureItem = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  font-family: "Fjalla One", Arial, sans-serif;
  font-size: 1.1rem;
  color: #333;

  @media (max-width: 768px) {
    font-size: 1rem;
  }
`;

const FeatureIcon = styled.div`
  width: 10px;
  height: 10px;
  background: red;
  border-radius: 50%;
  flex-shrink: 0;
`;

const CTAButton = styled.button`
  font-family: "Fjalla One", Arial, sans-serif;
  padding: 1.2rem 2.5rem;
  background: red;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1.1rem;
  font-weight: 400;
  text-transform: uppercase;
  letter-spacing: 1px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 8px 25px rgba(255, 0, 0, 0.3);
  align-self: flex-start;
  margin-top: 1rem;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 12px 35px rgba(255, 0, 0, 0.4);
    background: #cc0000;
  }

  @media (max-width: 768px) {
    align-self: center;
    width: 100%;
    max-width: 300px;
  }
`;

const RightContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

const ImageCard = styled.div`
  position: relative;
  width: 100%;
  height: 200px;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }

  @media (max-width: 768px) {
    height: 150px;
  }
`;

const CardImage = styled(Image)`
  object-fit: cover;
  object-position: center;
`;

const ImageOverlay = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.7));
  padding: 1rem;
  color: white;
  font-family: "Fjalla One", Arial, sans-serif;
  font-size: 0.9rem;
  font-weight: 400;
  text-transform: uppercase;
  letter-spacing: 1px;
`;

function About() {
  const products = [
    {
      id: 1,
      title: "Packaging Solutions",
      image: "/images/pro1.png",
    },
    {
      id: 2,
      title: "Industrial Grade",
      image: "/images/pro2.png",
    },
    {
      id: 3,
      title: "Office Essentials",
      image: "/images/tape3.png",
    },
  ];

  return (
    <AboutContainer id="about">
      <ContentWrapper>
        <LeftContent>
          <SectionTitle>Why Choose BOB Industries?</SectionTitle>
          <SectionSubtitle>We're not just another tape manufacturer. We're innovators, quality experts, and your trusted partner in adhesive solutions.</SectionSubtitle>

          <FeaturesList>
            <FeatureItem>
              <FeatureIcon />
              <span>Premium Quality Materials</span>
            </FeatureItem>
            <FeatureItem>
              <FeatureIcon />
              <span>Advanced Adhesive Technology</span>
            </FeatureItem>
            <FeatureItem>
              <FeatureIcon />
              <span>Custom Solutions Available</span>
            </FeatureItem>
            <FeatureItem>
              <FeatureIcon />
              <span>Fast & Reliable Delivery</span>
            </FeatureItem>
          </FeaturesList>

          <CTAButton>Explore Our Products</CTAButton>
        </LeftContent>

        <RightContent>
          {products.map((product, index) => (
            <ImageCard key={product.id}>
              <CardImage src={product.image} alt={product.title} fill priority={index === 0} />
              <ImageOverlay>{product.title}</ImageOverlay>
            </ImageCard>
          ))}
        </RightContent>
      </ContentWrapper>
    </AboutContainer>
  );
}

export default About;
