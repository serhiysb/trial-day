import styled, { createGlobalStyle } from 'styled-components';

export const GlobalStyles = createGlobalStyle`
  @import url("https://fonts.googleapis.com/css2?family=Lato:wght@400;700;900&display=swap");

  :root {
    --musement-coral: #fb6e53;
    --musement-bg: #f4f4f4;
    --musement-card: #ffffff;
    --musement-text: #223047;
    --musement-muted: #617085;
    --musement-border: rgba(0, 0, 0, 0.04);
    --musement-shadow: 0 10px 30px rgba(34, 48, 71, 0.08);
  }

  body {
    margin: 0;
    background: var(--musement-bg);
    color: var(--musement-text);
    font-family: "Lato", "Segoe UI", Arial, sans-serif;
  }
`;

export const Page = styled.div`
  min-height: 100vh;
  background: var(--musement-bg);
`;

export const Hero = styled.section`
  background: var(--musement-coral);
  color: #fff9f7;
  min-height: 392px;

  @media (max-width: 640px) {
    min-height: 420px;
  }
`;

export const Content = styled.section`
  padding: 48px 0 90px;
`;

export const Topbar = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 20;
  width: 100%;
  margin: 0;
  padding: 18px 46px 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  box-sizing: border-box;
  background: var(--musement-coral);

  @media (max-width: 980px) {
    flex-wrap: wrap;
    gap: 12px;
    padding-left: 28px;
    padding-right: 28px;
  }

  @media (max-width: 640px) {
    padding-left: 20px;
    padding-right: 20px;
  }
`;

export const TopbarLeft = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 26px;
  min-width: 0;

  @media (max-width: 980px) {
    width: 100%;
    flex-wrap: wrap;
    gap: 14px 22px;
  }
`;

export const Brand = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 11px;
  color: #ffffff;
  text-decoration: none;
  font-size: 25px;
  font-weight: 700;
  letter-spacing: -0.02em;
  white-space: nowrap;

  @media (max-width: 640px) {
    font-size: 22px;
  }
`;

export const BrandMark = styled.span`
  width: 38px;
  height: 38px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
`;

export const BrandIcon = styled.svg`
  width: 38px;
  height: 38px;
  display: block;
`;

export const TopNav = styled.nav`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 18px;
  margin-left: 0;
  flex: 0 1 auto;
  flex-wrap: nowrap;

  a {
    color: #fff8f4;
    text-decoration: none;
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.01em;
    white-space: nowrap;
  }

  @media (max-width: 980px) {
    width: 100%;
    justify-content: flex-start;
    flex-wrap: wrap;
    gap: 12px 18px;
    margin-left: 0;
    order: 3;
  }
`;

export const SearchBox = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 11px 16px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.15);
  color: #fff7f3;
  font-size: 13px;
  white-space: nowrap;
  font-weight: 500;
  margin-left: auto;
  flex-shrink: 0;

  @media (max-width: 980px) {
    margin-left: auto;
  }

  @media (max-width: 640px) {
    display: none;
  }
`;

export const SearchIcon = styled.span`
  font-size: 15px;
  line-height: 1;
`;

export const SearchHint = styled.span`
  opacity: 0.75;
`;

export const HeroContent = styled.div`
  max-width: 1180px;
  min-height: 318px;
  margin: 0 auto;
  padding: 112px 28px 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;

  @media (max-width: 640px) {
    padding-left: 20px;
    padding-right: 20px;
    min-height: 320px;
    padding-top: 120px;
    padding-bottom: 40px;
  }
`;

export const HeroTitle = styled.h1`
  margin: 0;
  color: #fff7f4;
  font-size: clamp(42px, 6.3vw, 70px);
  line-height: 1.06;
  font-weight: 700;
  letter-spacing: -0.03em;
  max-width: 860px;

  @media (max-width: 640px) {
    font-size: clamp(32px, 9vw, 46px);
    line-height: 1.08;
    max-width: 320px;
  }
`;

export const Container = styled.div`
  max-width: 1180px;
  margin: 0 auto;
  padding: 0 28px;

  @media (max-width: 640px) {
    padding-left: 20px;
    padding-right: 20px;
  }
`;

export const SectionHeader = styled.div`
  margin-bottom: 24px;
  text-align: center;
`;

export const SectionHeaderResources = styled(SectionHeader)`
  margin-top: 62px;
`;

export const SectionTitle = styled.h2`
  margin: 0;
  font-size: clamp(24px, 3.2vw, 38px);
  line-height: 1.22;
  font-weight: 400;
  color: #49576b;
  letter-spacing: -0.02em;
`;

export const CardGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 22px 24px;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`;

const CardSurface = styled.a`
  display: block;
  text-decoration: none;
  color: inherit;
  background: var(--musement-card);
  border-radius: 12px;
  border: 1px solid var(--musement-border);
  box-shadow: var(--musement-shadow);
  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 18px 36px rgba(34, 48, 71, 0.12);
  }
`;

export const DocCard = styled(CardSurface)`
  min-height: 160px;
  padding: 28px 30px 26px;

  @media (max-width: 640px) {
    padding: 24px 22px;
  }
`;

export const ResourceList = styled.div`
  display: grid;
  gap: 18px;
`;

export const ResourceCard = styled(CardSurface)`
  padding: 28px 30px;

  @media (max-width: 640px) {
    padding: 24px 22px;
  }
`;

export const CardTitle = styled.h3`
  margin: 0;
  font-size: 18px;
  line-height: 1.25;
  color: #162033;
  font-weight: 700;
`;

export const CardDescription = styled.p`
  margin: 16px 0 0;
  max-width: 390px;
  font-size: 15px;
  line-height: 1.55;
  color: #2d3a4f;

  @media (max-width: 640px) {
    font-size: 16px;
  }
`;

export const Footer = styled.footer`
  padding: 12px 24px 26px;
  text-align: center;

  p {
    margin: 0;
    font-size: 13px;
    line-height: 1.5;
    color: #6b7788;
  }
`;

export const AskAiButton = styled.button`
  position: fixed;
  right: 34px;
  bottom: 34px;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 13px 20px;
  border: 1px solid rgba(34, 48, 71, 0.08);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.96);
  color: #5b3cc4;
  box-shadow: 0 12px 28px rgba(34, 48, 71, 0.14);
  font: inherit;
  font-size: 14px;
  font-weight: 700;
  cursor: default;

  @media (max-width: 640px) {
    right: 18px;
    bottom: 18px;
    padding: 12px 18px;
  }
`;

export const AskAiSparkle = styled.span`
  color: #a855f7;
  font-size: 13px;
`;
