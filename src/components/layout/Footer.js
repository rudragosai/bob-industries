import React from "react";
import styled from "styled-components";
import { FiTwitter, FiFacebook, FiYoutube, FiInstagram, FiMail, FiPhone, FiMapPin, FiClock } from "react-icons/fi";

const FooterContainer = styled.footer`
  background-color: #1a1a1a;
  color: white;
  padding: 4rem 2rem 2rem 2rem;

  @media (max-width: 1024px) {
    padding: 3rem 1.5rem 1.5rem 1.5rem;
  }

  @media (max-width: 768px) {
    padding: 2.5rem 1rem 1rem 1rem;
  }

  @media (max-width: 480px) {
    padding: 2rem 0.8rem 0.8rem 0.8rem;
  }
`;

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr 1fr;
  gap: 3rem;

  @media (max-width: 1024px) {
    grid-template-columns: 2fr 1fr 1fr 1fr;
    gap: 2.5rem;
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;

const CompanySection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;

  @media (max-width: 768px) {
    grid-column: 1 / -1;
    text-align: center;
  }

  @media (max-width: 480px) {
    gap: 1rem;
  }
`;

const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;

  @media (max-width: 768px) {
    justify-content: center;
  }
`;

const LogoText = styled.h3`
  font-family: "Fjalla One", Arial, sans-serif;
  font-size: 1.8rem;
  font-weight: 400;
  color: white;
  margin: 0;

  @media (max-width: 768px) {
    font-size: 1.6rem;
  }

  @media (max-width: 480px) {
    font-size: 1.4rem;
  }
`;

const CompanyDescription = styled.p`
  font-family: "Fjalla One", Arial, sans-serif;
  font-size: 0.9rem;
  color: #ccc;
  line-height: 1.6;
  margin: 0;

  @media (max-width: 768px) {
    font-size: 0.85rem;
    text-align: center;
  }

  @media (max-width: 480px) {
    font-size: 0.8rem;
  }
`;

const ContactInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.8rem;

  @media (max-width: 768px) {
    align-items: center;
  }
`;

const ContactItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
  font-family: "Fjalla One", Arial, sans-serif;
  font-size: 0.85rem;
  color: #ccc;
  span{
    color: white;
  }

  @media (max-width: 768px) {
    justify-content: center;
    text-align: center;
  }

  @media (max-width: 480px) {
    font-size: 0.8rem;
    gap: 0.6rem;
  }
`;

const FooterSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;

  @media (max-width: 768px) {
    text-align: center;
  }

  @media (max-width: 480px) {
    gap: 0.8rem;
  }
`;

const SectionTitle = styled.h4`
  font-family: "Fjalla One", Arial, sans-serif;
  font-size: 1.1rem;
  font-weight: 400;
  color: white;
  margin: 0;
  text-transform: uppercase;
  letter-spacing: 1px;

  @media (max-width: 768px) {
    font-size: 1rem;
  }

  @media (max-width: 480px) {
    font-size: 0.9rem;
    letter-spacing: 0.8px;
  }
`;

const FooterLinks = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.8rem;

  @media (max-width: 480px) {
    gap: 0.6rem;
  }
`;

const FooterLink = styled.li`
  font-family: "Fjalla One", Arial, sans-serif;
  font-size: 0.85rem;
  color: #ccc;
  cursor: pointer;
  transition: color 0.2s ease;

  &:hover {
    color: red;
  }

  @media (max-width: 480px) {
    font-size: 0.8rem;
  }
`;

const NewsletterSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;

  @media (max-width: 768px) {
    grid-column: 1 / -1;
    text-align: center;
  }

  @media (max-width: 480px) {
    gap: 0.8rem;
  }
`;

const NewsletterTitle = styled.h4`
  font-family: "Fjalla One", Arial, sans-serif;
  font-size: 1.1rem;
  font-weight: 400;
  color: white;
  margin: 0;
  text-transform: uppercase;
  letter-spacing: 1px;
`;

const NewsletterDescription = styled.p`
  font-family: "Fjalla One", Arial, sans-serif;
  font-size: 0.85rem;
  color: #ccc;
  line-height: 1.5;
  margin: 0;
`;

const NewsletterForm = styled.form`
  display: flex;
  gap: 0.5rem;
  margin-top: 0.5rem;

  @media (max-width: 768px) {
    justify-content: center;
  }

  @media (max-width: 480px) {
    flex-direction: column;
    gap: 0.8rem;
    align-items: center;
  }
`;

const NewsletterInput = styled.input`
  flex: 1;
  padding: 0.8rem;
  border: 1px solid #444;
  border-radius: 4px;
  background: #333;
  color: white;
  font-family: "Fjalla One", Arial, sans-serif;
  font-size: 0.85rem;

  &::placeholder {
    color: #999;
  }

  &:focus {
    outline: none;
    border-color: red;
  }

  @media (max-width: 480px) {
    width: 100%;
    max-width: 300px;
    font-size: 0.8rem;
    padding: 0.7rem;
  }
`;

const NewsletterButton = styled.button`
  padding: 0.8rem 1.5rem;
  background: red;
  color: white;
  border: none;
  border-radius: 4px;
  font-family: "Fjalla One", Arial, sans-serif;
  font-size: 0.85rem;
  font-weight: 400;
  text-transform: uppercase;
  cursor: pointer;
  transition: background 0.2s ease;

  &:hover {
    background: #e55a2b;
  }

  @media (max-width: 480px) {
    width: 100%;
    max-width: 300px;
    font-size: 0.8rem;
    padding: 0.7rem 1.2rem;
  }
`;

const SocialIconsContainer = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;

  @media (max-width: 768px) {
    justify-content: center;
  }

  @media (max-width: 480px) {
    gap: 0.8rem;
    margin-top: 0.8rem;
  }
`;

const SocialIcon = styled.div`
  width: 40px;
  height: 40px;
  background: #333;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: red;
    transform: translateY(-2px);
  }

  @media (max-width: 480px) {
    width: 35px;
    height: 35px;
  }
`;

const BottomSection = styled.div`
  margin-top: 3rem;
  padding-top: 2rem;
  border-top: 1px solid #333;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;

  @media (max-width: 1024px) {
    margin-top: 2.5rem;
    padding-top: 1.5rem;
  }

  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;
    margin-top: 2rem;
    padding-top: 1.2rem;
  }

  @media (max-width: 480px) {
    margin-top: 1.5rem;
    padding-top: 1rem;
    gap: 0.8rem;
  }
`;

const CopyrightText = styled.p`
  font-family: "Fjalla One", Arial, sans-serif;
  font-size: 0.8rem;
  color: #999;
  margin: 0;

  @media (max-width: 480px) {
    font-size: 0.75rem;
  }
`;

const LegalLinks = styled.div`
  display: flex;
  gap: 2rem;

  @media (max-width: 768px) {
    gap: 1rem;
  }

  @media (max-width: 480px) {
    gap: 0.8rem;
    flex-wrap: wrap;
    justify-content: center;
  }
`;

const LegalLink = styled.a`
  font-family: "Fjalla One", Arial, sans-serif;
  font-size: 0.8rem;
  color: #999;
  text-decoration: none;
  transition: color 0.2s ease;

  &:hover {
    color: red;
  }

  @media (max-width: 480px) {
    font-size: 0.75rem;
  }
`;

function Footer() {
  return (
    <FooterContainer id="contact">
      <FooterContent>
        <CompanySection>
          <Logo>
            <LogoText>BOB</LogoText>
          </Logo>
          <CompanyDescription>
            Leading manufacturer of premium cello tape solutions. We provide high-quality adhesive products for packaging, industrial, and office applications.
          </CompanyDescription>
          <ContactInfo>
            <ContactItem>
              <FiPhone size={16} />
              <span>+91 98765 43210</span>
            </ContactItem>
            <ContactItem>
              <FiMapPin size={16} />
              <span>123 Industrial Park, Mumbai, India 400001</span>
            </ContactItem>
            <ContactItem>
              <FiClock size={16} />
              <span>Mon-Fri: 9AM-6PM</span>
            </ContactItem>
          </ContactInfo>
          <SocialIconsContainer>
            <SocialIcon>
              <FiTwitter size={18} />
            </SocialIcon>
            <SocialIcon>
              <FiFacebook size={18} />
            </SocialIcon>
            <SocialIcon>
              <FiYoutube size={18} />
            </SocialIcon>
            <SocialIcon>
              <FiInstagram size={18} />
            </SocialIcon>
            <SocialIcon>
              <FiMail size={18} />
            </SocialIcon>
          </SocialIconsContainer>
        </CompanySection>

        <FooterSection>
          <SectionTitle>Products</SectionTitle>
          <FooterLinks>
            <FooterLink>Packaging Tape</FooterLink>
            <FooterLink>Industrial Tape</FooterLink>
            <FooterLink>Office Tape</FooterLink>
            <FooterLink>Custom Solutions</FooterLink>
            <FooterLink>Bulk Orders</FooterLink>
            <FooterLink>New Products</FooterLink>
          </FooterLinks>
        </FooterSection>

        <FooterSection>
          <SectionTitle>Company</SectionTitle>
          <FooterLinks>
            <FooterLink>About Us</FooterLink>
            <FooterLink>Our Story</FooterLink>
            <FooterLink>Careers</FooterLink>
            <FooterLink>News & Updates</FooterLink>
            <FooterLink>Partnerships</FooterLink>
            <FooterLink>Contact Us</FooterLink>
          </FooterLinks>
        </FooterSection>

        <FooterSection>
          <SectionTitle>Support</SectionTitle>
          <FooterLinks>
            <FooterLink>Help Center</FooterLink>
            <FooterLink>Product Guides</FooterLink>
            <FooterLink>Technical Support</FooterLink>
            <FooterLink>Warranty</FooterLink>
            <FooterLink>Returns</FooterLink>
            <FooterLink>FAQ</FooterLink>
          </FooterLinks>
        </FooterSection>

        <NewsletterSection>
          <NewsletterTitle>Newsletter</NewsletterTitle>
          <NewsletterDescription>Stay updated with our latest products and industry insights.</NewsletterDescription>
          <NewsletterForm>
            <NewsletterInput type="email" placeholder="Enter your email" />
            <NewsletterButton type="submit">Subscribe</NewsletterButton>
          </NewsletterForm>
        </NewsletterSection>
      </FooterContent>

      <BottomSection>
        <CopyrightText>© 2025 BOB Industries. All rights reserved.</CopyrightText>
        <LegalLinks>
          <LegalLink href="#">Privacy Policy</LegalLink>
          <LegalLink href="#">Terms of Service</LegalLink>
          <LegalLink href="#">Cookie Policy</LegalLink>
        </LegalLinks>
      </BottomSection>
    </FooterContainer>
  );
}

export default Footer;
