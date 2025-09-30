import React from "react";
import styled from "styled-components";

const VideoContainer = styled.section`
  padding: 4rem 2rem;
  background-color: white;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;

  @media (max-width: 768px) {
    flex-direction: column;
    padding: 2rem 1rem;
    gap: 2rem;
  }
`;

const ContentWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 4rem;
  max-width: 1200px;
  width: 100%;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 2rem;
  }
`;

const PhoneSection = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
`;

const PhoneMockup = styled.div`
  width: 280px;
  height: 560px;
  background: #000;
  border-radius: 40px;
  padding: 8px;
  position: relative;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);

  @media (max-width: 768px) {
    width: 240px;
    height: 480px;
    border-radius: 30px;
  }

  &::before {
    content: "";
    position: absolute;
    top: 20px;
    left: 50%;
    transform: translateX(-50%);
    width: 60px;
    height: 4px;
    background: #333;
    border-radius: 2px;
    z-index: 2;
  }
`;

const PhoneScreen = styled.div`
  width: 100%;
  height: 100%;
  background: #000;
  border-radius: 32px;
  overflow: hidden;
  position: relative;

  @media (max-width: 768px) {
    border-radius: 22px;
  }
`;

const VideoElement = styled.video`
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 32px;

  @media (max-width: 768px) {
    border-radius: 22px;
  }
`;

const TextSection = styled.div`
  flex: 1;
  padding: 2rem 0;
  max-width: 500px;

  @media (max-width: 768px) {
    text-align: center;
    max-width: 100%;
  }
`;

const MainTitle = styled.h2`
  font-family: "Fjalla One", Arial, sans-serif;
  font-size: 3rem;
  font-weight: 400;
  color: #333;
  margin-bottom: 1.5rem;
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 2.2rem;
  }
`;

const Description = styled.p`
  font-family: "Fjalla One", Arial, sans-serif;
  font-size: 1.2rem;
  color: #666;
  line-height: 1.6;
  margin-bottom: 2.5rem;

  @media (max-width: 768px) {
    font-size: 1.1rem;
  }
`;

const CTAButton = styled.button`
  font-family: "Fjalla One", Arial, sans-serif;
  padding: 1.2rem 2.5rem;
  background: red;
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 1.1rem;
  font-weight: 400;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(0, 122, 255, 0.3);

  &:hover {
    transform: translateY(-2px);
  }

  @media (max-width: 768px) {
    width: 100%;
    max-width: 300px;
  }
`;

function Video() {
  return (
    <VideoContainer id="video">
      <ContentWrapper>
        <PhoneSection>
          <PhoneMockup>
            <PhoneScreen>
              <VideoElement autoPlay muted loop playsInline poster="/images/tape1.png">
                <source src="/images/box.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </VideoElement>
            </PhoneScreen>
          </PhoneMockup>
        </PhoneSection>

        <TextSection>
          <MainTitle>Premium Tape Solutions, at Your Fingertips</MainTitle>
          <Description>
            With BOB Industries, explore our complete range of cello tapes and get personalized recommendations—just like you're shopping in-store—all from your device.
          </Description>
          <CTAButton>Explore Products</CTAButton>
        </TextSection>
      </ContentWrapper>
    </VideoContainer>
  );
}

export default Video;
