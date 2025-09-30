import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { FiChevronLeft, FiChevronRight, FiStar, FiFacebook, FiInstagram, FiTwitter } from "react-icons/fi";

const ReviewContainer = styled.section`
  padding: 4rem 2rem;
  background: #f8f9fa;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;

  @media (max-width: 1024px) {
    padding: 3rem 1.5rem;
    min-height: 90vh;
  }

  @media (max-width: 768px) {
    padding: 2rem 1rem;
    min-height: 80vh;
  }

  @media (max-width: 480px) {
    padding: 1.5rem 0.8rem;
    min-height: 70vh;
  }
`;

const ContentWrapper = styled.div`
  max-width: 1200px;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3rem;

  @media (max-width: 1024px) {
    gap: 2.5rem;
  }

  @media (max-width: 768px) {
    gap: 2rem;
  }

  @media (max-width: 480px) {
    gap: 1.5rem;
  }
`;

const SectionHeader = styled.div`
  text-align: center;
  max-width: 600px;

  @media (max-width: 768px) {
    max-width: 100%;
  }
`;

const SectionTitle = styled.h2`
  font-family: "Fjalla One", Arial, sans-serif;
  font-size: 3rem;
  font-weight: 400;
  color: #333;
  margin: 0 0 1rem 0;
  text-transform: uppercase;
  letter-spacing: 2px;

  .highlight {
    color: red;
  }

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

const CarouselContainer = styled.div`
  position: relative;
  width: 100%;
  max-width: 1200px;
  height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;

  @media (max-width: 1024px) {
    height: 350px;
  }

  @media (max-width: 768px) {
    height: 300px;
  }

  @media (max-width: 480px) {
    height: 250px;
  }
`;

const CarouselTrack = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
  transform: translateX(${(props) => props.translateX}px);
  position: relative;
`;

const ReviewCard = styled.div`
  width: 280px;
  background: white;
  border-radius: 16px;
  padding: 2rem;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  margin: 0 15px;
  position: relative;
  transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);

  /* Center card (active) */
  ${(props) =>
    props.position === "center" &&
    `
    opacity: 1;
    transform: scale(1) translateY(0);
    z-index: 3;
  `}

  /* Side cards (active but not center) */
  ${(props) =>
    props.position === "side" &&
    `
    opacity: 0.7;
    transform: scale(0.9) translateY(-20px);
    z-index: 2;
  `}
  
  /* Far side cards (blurred) */
  ${(props) =>
    props.position === "far" &&
    `
    opacity: 0.3;
    transform: scale(0.8) translateY(-30px);
    z-index: 1;
    filter: blur(2px);
  `}

  @media (max-width: 1024px) {
    width: 260px;
    padding: 1.8rem;
    margin: 0 12px;
  }

  @media (max-width: 768px) {
    width: 250px;
    margin: 0 10px;
    padding: 1.5rem;
  }

  @media (max-width: 480px) {
    width: 220px;
    margin: 0 8px;
    padding: 1.2rem;
    border-radius: 12px;
  }
`;

const ProfileSection = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 1.5rem;

  @media (max-width: 480px) {
    margin-bottom: 1rem;
  }
`;

const ProfileImage = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: ${(props) => props.bgColor || "#e5e7eb"};
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 1rem;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  @media (max-width: 480px) {
    width: 50px;
    height: 50px;
    margin-right: 0.8rem;
  }
`;

const ProfileInfo = styled.div`
  flex: 1;
`;

const ProfileName = styled.h3`
  font-family: "Fjalla One", Arial, sans-serif;
  font-size: 1.1rem;
  font-weight: 400;
  color: #333;
  margin: 0 0 0.25rem 0;
  text-transform: uppercase;

  @media (max-width: 480px) {
    font-size: 1rem;
  }
`;

const ProfileRole = styled.p`
  font-family: "Fjalla One", Arial, sans-serif;
  font-size: 0.8rem;
  color: red;
  margin: 0;
  text-transform: uppercase;
  letter-spacing: 1px;

  @media (max-width: 480px) {
    font-size: 0.75rem;
  }
`;

const SocialIcon = styled.div`
  color: ${(props) => props.color || "#666"};
  margin-left: 0.5rem;

  @media (max-width: 480px) {
    margin-left: 0.3rem;
  }
`;

const Rating = styled.div`
  display: flex;
  gap: 0.25rem;
  margin-bottom: 1rem;

  @media (max-width: 480px) {
    margin-bottom: 0.8rem;
  }
`;

const StarIcon = styled(FiStar)`
  width: 16px;
  height: 16px;
  fill: #fbbf24;
  color: #fbbf24;

  @media (max-width: 480px) {
    width: 14px;
    height: 14px;
  }
`;

const QuoteIcon = styled.div`
  font-size: 3rem;
  color: #e5e7eb;
  line-height: 1;
  margin-bottom: 1rem;

  @media (max-width: 480px) {
    font-size: 2.5rem;
    margin-bottom: 0.8rem;
  }
`;

const ReviewText = styled.p`
  font-family: "Fjalla One", Arial, sans-serif;
  font-size: 0.9rem;
  color: #666;
  line-height: 1.5;
  margin: 0;

  @media (max-width: 480px) {
    font-size: 0.8rem;
  }
`;

const Navigation = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 2rem;
  margin-top: 2rem;

  @media (max-width: 768px) {
    gap: 1.5rem;
    margin-top: 1.5rem;
  }

  @media (max-width: 480px) {
    gap: 1rem;
    margin-top: 1rem;
  }
`;

const NavButton = styled.button`
  background: ${(props) => (props.active ? "red" : "#e5e7eb")};
  color: ${(props) => (props.active ? "white" : "#666")};
  border: none;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: red;
    color: white;
  }

  @media (max-width: 480px) {
    width: 35px;
    height: 35px;
  }
`;

const DotsContainer = styled.div`
  display: flex;
  gap: 0.5rem;

  @media (max-width: 480px) {
    gap: 0.3rem;
  }
`;

const Dot = styled.button`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: ${(props) => (props.active ? "red" : "#e5e7eb")};
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: red;
  }

  @media (max-width: 480px) {
    width: 10px;
    height: 10px;
  }
`;

const CTAButton = styled.button`
  font-family: "Fjalla One", Arial, sans-serif;
  padding: 1.2rem 3rem;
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
  margin-top: 2rem;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 12px 35px rgba(255, 0, 0, 0.4);
    background: red;
  }

  @media (max-width: 1024px) {
    padding: 1rem 2.5rem;
    font-size: 1rem;
  }

  @media (max-width: 768px) {
    width: 100%;
    max-width: 300px;
    padding: 0.9rem 2rem;
  }

  @media (max-width: 480px) {
    max-width: 280px;
    padding: 0.8rem 1.5rem;
    font-size: 0.9rem;
    margin-top: 1.5rem;
  }
`;

function Review() {
  const [currentIndex, setCurrentIndex] = useState(2); // Start with middle card
  const [translateX, setTranslateX] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const reviews = [
    {
      id: 1,
      name: "Boom Chat",
      role: "DESIGNER",
      social: "facebook",
      socialColor: "#1877f2",
      rating: 5,
      text: "xcepteur sint occaecat cupidatat ion proident, sunt in culpa",
      profileBg: "#e5e7eb",
    },
    {
      id: 2,
      name: "Frank Klin",
      role: "DESIGNER",
      social: "instagram",
      socialColor: "#e4405f",
      rating: 5,
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed.",
      profileBg: "#dbeafe",
    },
    {
      id: 3,
      name: "Linda Anand",
      role: "DOCTOR",
      social: "facebook",
      socialColor: "#1877f2",
      rating: 5,
      text: "abore et dolore magna aliqua. Ut enim ad minim veniam.",
      profileBg: "#1f2937",
    },
    {
      id: 4,
      name: "David Gueta",
      role: "ARTIST",
      social: "twitter",
      socialColor: "#1da1f2",
      rating: 5,
      text: "exercitation ullamco laboris nisi ut aliquip ex ea commodo quat.",
      profileBg: "#dcfce7",
    },
    {
      id: 5,
      name: "Soda Lanna",
      role: "DESIGNER",
      social: "facebook",
      socialColor: "#1877f2",
      rating: 5,
      text: "Duis aute irure dolor in reprehen derit in voluptate",
      profileBg: "#e5e7eb",
    },
  ];

  useEffect(() => {
    // Calculate translateX to center the current card
    const cardWidth = 280 + 30; // card width + margin
    const centerOffset = (5 * cardWidth) / 2 - cardWidth / 2; // Center of 5 cards
    const currentOffset = currentIndex * cardWidth;
    setTranslateX(centerOffset - currentOffset);
  }, [currentIndex]);

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reviews.length);
    }, 3000); // Change slide every 3 seconds

    return () => clearInterval(interval);
  }, [isAutoPlaying, reviews.length]);

  const nextSlide = () => {
    setIsAutoPlaying(false); // Stop auto-play when user interacts
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const prevSlide = () => {
    setIsAutoPlaying(false); // Stop auto-play when user interacts
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const goToSlide = (index) => {
    setIsAutoPlaying(false); // Stop auto-play when user interacts
    setCurrentIndex(index);
  };

  const getCardPosition = (index) => {
    const diff = Math.abs(index - currentIndex);
    if (diff === 0) return "center";
    if (diff === 1) return "side";
    return "far";
  };

  const getSocialIcon = (social) => {
    switch (social) {
      case "facebook":
        return <FiFacebook size={16} />;
      case "instagram":
        return <FiInstagram size={16} />;
      case "twitter":
        return <FiTwitter size={16} />;
      default:
        return <FiFacebook size={16} />;
    }
  };

  return (
    <ReviewContainer id="review">
      <ContentWrapper>
        <SectionHeader>
          <SectionTitle>
            What Our <span className="highlight">Customers</span> Are Saying
          </SectionTitle>
          <SectionSubtitle>But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete</SectionSubtitle>
        </SectionHeader>

        <CarouselContainer>
          <CarouselTrack translateX={translateX}>
            {reviews.map((review, index) => (
              <ReviewCard key={review.id} position={getCardPosition(index)}>
                <ProfileSection>
                  <ProfileImage bgColor={review.profileBg}>
                    <div style={{ width: "100%", height: "100%", background: review.profileBg, borderRadius: "50%" }} />
                  </ProfileImage>
                  <ProfileInfo>
                    <ProfileName>{review.name}</ProfileName>
                    <ProfileRole>{review.role}</ProfileRole>
                  </ProfileInfo>
                  <SocialIcon color={review.socialColor}>{getSocialIcon(review.social)}</SocialIcon>
                </ProfileSection>

                <Rating>
                  {[...Array(review.rating)].map((_, i) => (
                    <StarIcon key={i} />
                  ))}
                </Rating>

                <QuoteIcon>"</QuoteIcon>
                <ReviewText>{review.text}</ReviewText>
              </ReviewCard>
            ))}
          </CarouselTrack>
        </CarouselContainer>

        <Navigation>
          <NavButton onClick={prevSlide}>
            <FiChevronLeft size={20} />
          </NavButton>

          <DotsContainer>
            {reviews.map((_, index) => (
              <Dot key={index} active={index === currentIndex} onClick={() => goToSlide(index)} />
            ))}
          </DotsContainer>

          <NavButton onClick={nextSlide} active>
            <FiChevronRight size={20} />
          </NavButton>
        </Navigation>

        <CTAButton>SHOP NOW</CTAButton>
      </ContentWrapper>
    </ReviewContainer>
  );
}

export default Review;
