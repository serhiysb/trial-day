import * as React from 'react';
import {
  AskAiButton,
  AskAiSparkle,
  Brand,
  BrandIcon,
  BrandMark,
  CardDescription,
  CardGrid,
  CardTitle,
  Container,
  Content,
  DocCard,
  Footer,
  GlobalStyles,
  Hero,
  HeroContent,
  HeroTitle,
  Page,
  ResourceCard,
  ResourceList,
  SearchBox,
  SearchHint,
  SearchIcon,
  SectionHeader,
  SectionHeaderResources,
  SectionTitle,
  Topbar,
  TopbarLeft,
  TopNav,
} from './index.page.styles';

const navLinks = [
  { label: 'API', href: '/api/getting-started' },
  { label: 'White label', href: '/white-label' },
  { label: 'Widgets', href: '/widgets' },
  { label: 'Analytics', href: '/analytics' },
  { label: 'Best practices', href: '/api/best-practices' },
  { label: 'Contact us', href: '/contact-us' },
];

const solutionCards = [
  {
    title: 'API',
    description: 'Integrate with our API to sell activities from the Musement catalog.',
    href: '/api/getting-started',
  },
  {
    title: 'White label',
    description: 'Our white label solution lets you sell activities with your own branding.',
    href: '/white-label',
  },
  {
    title: 'Referral links',
    description:
      "A simple solution to associate your customers' bookings on Musement with your account.",
    href: '/referral-links',
  },
  {
    title: 'Widgets',
    description: 'Promote activities from the Musement catalog on your own site with one of our widgets.',
    href: '/widgets',
  },
];

const resourceCards = [
  { title: 'Analytics', href: '/analytics' },
  { title: 'Best practices', href: '/api/best-practices' },
  { title: 'Contact us', href: '/contact-us' },
];

export default function HomePage() {
  return (
    <>
      <GlobalStyles />
      <Page>
        <Hero>
          <Topbar>
            <TopbarLeft>
              <Brand href="/">
                <BrandMark aria-hidden="true">
                  <BrandIcon viewBox="0 0 40 40">
                    <path
                      d="M10 9.5c2.8 0 5 1.3 6.5 3.5c1.2-2.1 3.4-3.5 6.3-3.5c4.6 0 7.8 3.2 7.8 7.8c0 7.4-8.5 12.1-10.8 13.2a1.5 1.5 0 0 1-1.3 0C16.2 29.4 8 24.6 8 17.3c0-4.6 3.2-7.8 8-7.8Z"
                      fill="currentColor"
                    />
                  </BrandIcon>
                </BrandMark>
                <span>musement</span>
              </Brand>

              <TopNav aria-label="Primary">
                {navLinks.map((item) => (
                  <a key={item.label} href={item.href}>
                    {item.label}
                  </a>
                ))}
              </TopNav>
            </TopbarLeft>

            <SearchBox aria-hidden="true">
              <SearchIcon>⌕</SearchIcon>
              <span>Search</span>
              <SearchHint>Ctrl+K</SearchHint>
            </SearchBox>
          </Topbar>

          <HeroContent>
            <HeroTitle>Musement partner docs</HeroTitle>
          </HeroContent>
        </Hero>

        <Content>
          <Container>
            <SectionHeader>
              <SectionTitle>What kind of documentation are you looking for?</SectionTitle>
            </SectionHeader>

            <CardGrid>
              {solutionCards.map((card) => (
                <DocCard key={card.title} href={card.href}>
                  <CardTitle>{card.title}</CardTitle>
                  <CardDescription>{card.description}</CardDescription>
                </DocCard>
              ))}
            </CardGrid>

            <SectionHeaderResources>
              <SectionTitle>Other resources</SectionTitle>
            </SectionHeaderResources>

            <ResourceList>
              {resourceCards.map((card) => (
                <ResourceCard key={card.title} href={card.href}>
                  <CardTitle>{card.title}</CardTitle>
                </ResourceCard>
              ))}
            </ResourceList>
          </Container>
        </Content>

        <Footer>
          <p>Copyright © TUI Musement. All rights reserved.</p>
        </Footer>

        <AskAiButton type="button">
          <AskAiSparkle>✦</AskAiSparkle>
          <span>Ask AI</span>
        </AskAiButton>
      </Page>
    </>
  );
}
