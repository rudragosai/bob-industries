import React from "react";
import styled, { keyframes } from "styled-components";

const MarqueeContainer = styled.section`
  width: 100%;
  overflow: hidden;
  background: #faf9f7;
  border-top: 1px solid black;
  border-bottom: 1px solid black;
`;

const scroll = keyframes`
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
`;

const Track = styled.div`
  display: flex;
  width: 200%;
  will-change: transform;
  align-items: center;
  animation: ${scroll} ${(props) => props.duration || 30}s linear infinite;
  &:hover {
    animation-play-state: paused;
  }
`;

const Item = styled.span`
  font-family: "Fjalla One", Arial, sans-serif;
  font-size: 2.5rem;
  font-weight: 400;
  letter-spacing: 1px;
  white-space: nowrap;
  color: #111;
  padding: 1.25rem 1.5rem;

  @media (max-width: 768px) {
    font-size: 1.5rem;
    padding: 0.9rem 1rem;
  }
`;

const Separator = styled.span`
  padding: 0 1rem;
  color: red;
  font-size: 1.5rem;
`;

function buildContent(text) {
  return (
    <>
      {text.map((t, idx) => (
        <React.Fragment key={`marq-${idx}`}>
          <Item>{t}</Item>
          <Separator>•</Separator>
        </React.Fragment>
      ))}
    </>
  );
}

function Marquee({ items, speed = 26 }) {
  const content = items && items.length > 0 ? items : ["OUR CORE VALUES: FREEDOM", "HUNGER", "TRUST", "QUALITY TAPES", "BOB INDUSTRIES"];

  return (
    <MarqueeContainer>
      <Track duration={speed}>
        {buildContent(content)}
        {buildContent(content)}
      </Track>
    </MarqueeContainer>
  );
}

export default Marquee;
