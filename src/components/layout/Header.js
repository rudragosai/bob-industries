import React, { useState } from "react";
import styled from "styled-components";
import { FiSearch, FiShoppingBag, FiPackage, FiMenu, FiX } from "react-icons/fi";

const HeaderWrapper = styled.div`
  position: sticky;
  top: 0;
  z-index: 100;
`;

const PromoBanner = styled.div`
  background-color: #2c2c2c;
  color: white;
  padding: 0.5rem 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  font-size: 0.875rem;
  font-weight: 500;

  @media (max-width: 768px) {
    padding: 0.5rem 1rem;
    font-size: 0.75rem;
    text-align: center;
  }

  @media (max-width: 480px) {
    padding: 0.4rem 0.8rem;
    font-size: 0.7rem;
  }
`;

const PromoText = styled.span`
  color: #90ee90;
  margin-right: 0.5rem;
`;

const PromoLink = styled.span`
  color: white;
  cursor: pointer;
  text-decoration: underline;
`;

const CloseButton = styled.button`
  position: absolute;
  right: 2rem;
  background: none;
  border: none;
  color: white;
  font-size: 1.2rem;
  cursor: pointer;
  padding: 0;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;

  @media (max-width: 768px) {
    right: 1rem;
    width: 18px;
    height: 18px;
    font-size: 1rem;
  }

  @media (max-width: 480px) {
    right: 0.8rem;
    width: 16px;
    height: 16px;
    font-size: 0.9rem;
  }
`;

const HeaderContainer = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 2rem;
  background-color: #faf9f7;
  border-bottom: 1px solid #e9ecef;

  @media (max-width: 1024px) {
    padding: 0.8rem 1.5rem;
  }

  @media (max-width: 768px) {
    padding: 0.8rem 1rem;
    flex-wrap: wrap;
    gap: 1rem;
  }

  @media (max-width: 480px) {
    padding: 0.6rem 0.8rem;
    flex-direction: column;
    align-items: stretch;
    gap: 0.8rem;
  }
`;

const LogoContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;

  @media (max-width: 480px) {
    justify-content: center;
    gap: 0.5rem;
  }
`;

const LogoText = styled.h1`
  font-family: "Fjalla One", Arial, sans-serif;
  font-size: 1.5rem;
  font-weight: 400;
  color: #000;
  margin: 0;
  letter-spacing: 0.5px;
  display: flex;
  align-items: center;

  img {
    height: 40px;
    width: auto;
    object-fit: contain;
    max-width: 120px;
  }

  @media (max-width: 768px) {
    font-size: 1.3rem;

    img {
      height: 35px;
      max-width: 100px;
    }
  }

  @media (max-width: 480px) {
    font-size: 1.2rem;

    img {
      height: 30px;
      max-width: 80px;
    }
  }
`;

const IconWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  color: #000;
  cursor: pointer;
  transition: color 0.2s ease;

  &:hover {
    color: #ff6b35;
  }
`;

const CartWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  color: #000;
  cursor: pointer;
  transition: color 0.2s ease;

  &:hover {
    color: #ff6b35;
  }
`;

const CartBadge = styled.div`
  position: absolute;
  top: -8px;
  right: -8px;
  background-color: #ff6b35;
  color: white;
  border-radius: 50%;
  width: 16px;
  height: 16px;
  font-size: 10px;
  font-weight: bold;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Navigation = styled.nav`
  display: flex;
  gap: 2rem;
  align-items: center;

  @media (max-width: 1024px) {
    gap: 1.5rem;
  }

  @media (max-width: 768px) {
    display: none;
  }
`;

const MobileNavigation = styled.nav`
  display: none;

  @media (max-width: 768px) {
    display: flex;
    flex-direction: column;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: #faf9f7;
    border-top: 1px solid #e9ecef;
    padding: 1rem;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    transform: ${(props) => (props.isOpen ? "translateY(0)" : "translateY(-100%)")};
    opacity: ${(props) => (props.isOpen ? "1" : "0")};
    visibility: ${(props) => (props.isOpen ? "visible" : "hidden")};
    transition: all 0.3s ease;
    z-index: 99;
  }
`;

const MobileNavLink = styled.a`
  font-family: "Fjalla One", Arial, sans-serif;
  font-size: 1rem;
  font-weight: 400;
  color: #333;
  text-decoration: none;
  transition: color 0.2s ease;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  padding: 0.8rem 0;
  border-bottom: 1px solid #e9ecef;
  text-align: center;

  &:hover {
    color: #ff6b35;
  }

  &:last-child {
    border-bottom: none;
  }
`;

const NavLink = styled.a`
  font-family: "Fjalla One", Arial, sans-serif;
  font-size: 1rem;
  font-weight: 400;
  color: #333;
  text-decoration: none;
  transition: color 0.2s ease;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  white-space: nowrap;

  &:hover {
    color: #ff6b35;
  }

  @media (max-width: 768px) {
    font-size: 0.9rem;
    letter-spacing: 0.3px;
  }

  @media (max-width: 480px) {
    font-size: 0.8rem;
    letter-spacing: 0.2px;
  }
`;

const IconContainer = styled.div`
  display: flex;
  gap: 1.5rem;
  align-items: center;

  @media (max-width: 768px) {
    gap: 1rem;
    order: 2;
  }

  @media (max-width: 480px) {
    gap: 0.8rem;
    justify-content: center;
  }
`;

const HamburgerButton = styled.button`
  display: none;
  background: none;
  border: none;
  color: #333;
  cursor: pointer;
  padding: 0.5rem;
  transition: color 0.2s ease;

  &:hover {
    color: #ff6b35;
  }

  @media (max-width: 768px) {
    display: flex;
    align-items: center;
    justify-content: center;
    order: 1;
  }
`;

function Header() {
  const [showPromo, setShowPromo] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <HeaderWrapper>
      {showPromo && (
        <PromoBanner>
          <PromoText>NEW: INDUSTRIAL TAPE COLLECTION</PromoText>
          <PromoLink>SHOP HERE</PromoLink>
          <CloseButton onClick={() => setShowPromo(false)}>×</CloseButton>
        </PromoBanner>
      )}

      <HeaderContainer>
        <LogoContainer>
          <LogoText>
            <img src="/images/logo.jpg" alt="Logo" />
          </LogoText>
          <IconWrapper>
            <FiPackage size={24} />
          </IconWrapper>
        </LogoContainer>

        <Navigation>
          <NavLink href="#home">HOME</NavLink>
          <NavLink href="#about">ABOUT</NavLink>
          <NavLink href="#video">VIDEO</NavLink>
          <NavLink href="#info">PRODUCTS</NavLink>
          <NavLink href="#choice">CHOICE</NavLink>
          <NavLink href="#review">REVIEWS</NavLink>
          <NavLink href="#contact">CONTACT</NavLink>
        </Navigation>

        <IconContainer>
          <HamburgerButton onClick={toggleMobileMenu}>{isMobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}</HamburgerButton>
          <IconWrapper>
            <FiSearch size={24} />
          </IconWrapper>
          <CartWrapper>
            <FiShoppingBag size={24} />
            <CartBadge>0</CartBadge>
          </CartWrapper>
        </IconContainer>
      </HeaderContainer>

      <MobileNavigation isOpen={isMobileMenuOpen}>
        <MobileNavLink href="#home" onClick={closeMobileMenu}>
          HOME
        </MobileNavLink>
        <MobileNavLink href="#about" onClick={closeMobileMenu}>
          ABOUT
        </MobileNavLink>
        <MobileNavLink href="#video" onClick={closeMobileMenu}>
          VIDEO
        </MobileNavLink>
        <MobileNavLink href="#info" onClick={closeMobileMenu}>
          PRODUCTS
        </MobileNavLink>
        <MobileNavLink href="#choice" onClick={closeMobileMenu}>
          CHOICE
        </MobileNavLink>
        <MobileNavLink href="#review" onClick={closeMobileMenu}>
          REVIEWS
        </MobileNavLink>
        <MobileNavLink href="#contact" onClick={closeMobileMenu}>
          CONTACT
        </MobileNavLink>
      </MobileNavigation>
    </HeaderWrapper>
  );
}

export default Header;
