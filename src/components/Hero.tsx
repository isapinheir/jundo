import styled from 'styled-components';
import theme from '../theme'

export function Hero() {
  return (
    <HeroSection>
      <HeroContent>
        <HeroTitle>
          Sua pele pura
          <br />
          <HeroAccent>como nunca antes</HeroAccent>
        </HeroTitle>
        
        <HeroLead>
					A Jundo é uma marca japonesa de cosméticos desenvolvida para restaurar 
					a pele a sua condição natural.<br />
					Usando técnicas milenares, oferecemos os melhores tratamentos naturais 
					para seu bem estar.
        </HeroLead>
        
        <ActionButton href="#/produtos">
          Descubra
        </ActionButton>
      </HeroContent>

      <HeroVisual aria-hidden="true">
        <Orb />
        
        <HeroTile>
          <HeroTileArt data-art="headphones" />
          <HeroTileName>Hidratante Sei Lá</HeroTileName>
          <HeroTileSub>Leveza extrema</HeroTileSub>
        </HeroTile>
        
        <HeroChip>Linha Jade</HeroChip>
      </HeroVisual>
    </HeroSection>
  );
}

const HeroSection = styled.div`
  position: relative;
  overflow: hidden;
  padding: 2rem;
  border-radius: var(--radius-lg, 24px);
  border: 1px solid rgba(255, 255, 255, 0.9);
  background:
    radial-gradient(34rem 20rem at 85% 0%, rgba(126, 217, 87, 0.3), transparent 60%),
    radial-gradient(30rem 22rem at 0% 100%, rgba(101, 232, 0, 0.28), transparent 62%),
    linear-gradient(135deg, #ffffff 0%, var(--beige, #f7f5f0) 45%, #cafbc9 100%);
  box-shadow: var(--shadow-lift, 0 20px 40px rgba(0, 0, 0, 0.08)), inset 0 1px 0 #fff;
  display: grid;
  gap: 1.4rem;

	@media(min-width: ${theme.breakpoints.md}){
		padding: 2.75rem 40px; 
	}

	@media(min-width: ${theme.breakpoints.lg}){
		grid-template-columns: 1.15fr 1fr;
		align-items: center; 
		gap: 2.25rem;
		padding: 56px 56px;
	}
`;

const HeroContent = styled.div`
  /* Container de conteúdo */
`;

const HeroTitle = styled.h1`
  margin-top: var(--gutter, 0);
  text-align: center;
  font-family: var(--title-font, sans-serif);
  font-size: clamp(2.2rem, 8.5vw, 4rem);
  font-weight: 800;
  line-height: 1.04;
  letter-spacing: -0.035em;

	@media(min-width: ${theme.breakpoints.sm}){
		font-size: 2.6rem;
	}

	@media(min-width: ${theme.breakpoints.md}){
		font-size: 3.6rem;
	}

	@media(min-width: ${theme.breakpoints.lg}){
		text-align: left;
		white-space: nowrap;
	}
`;

const HeroAccent = styled.span`
  background: linear-gradient(90deg, #0086bf, #3e9a22);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
`;

const HeroLead = styled.p`
  margin: 1.3rem 0 1.7rem;
  max-width: 34rem;
  font-size: 0.8rem;
  color: var(--ink, #1a1a1a);

	@media(min-width: ${theme.breakpoints.sm}){
		font-size: 1rem;
	}
`;

// Estilização base combinando .btn, .btn--glossy e .btn--lg
const ActionButton = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.9rem 2rem;
  border-radius: var(--radius-pill, 9999px);
  font-weight: 700;
  font-size: 1rem;
  text-decoration: none;
  color: #ffffff;
  background: linear-gradient(180deg, #3e9a22 0%, #2a7015 100%);
  box-shadow: 
    0 10px 20px rgba(62, 154, 34, 0.25),
    inset 0 1px 1px rgba(255, 255, 255, 0.5);
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 
      0 14px 24px rgba(62, 154, 34, 0.35),
      inset 0 1px 1px rgba(255, 255, 255, 0.6);
  }
`;

const HeroVisual = styled.div`
  position: relative;
  min-height: 15rem;
  display: grid;
  place-items: center;
	
	@media(min-width: ${theme.breakpoints.lg}){
		min-height: 360px;
	}  
`;

const Orb = styled.div`
  position: relative;
  width: clamp(190px, 52vw, 300px);
  aspect-ratio: 1;
  border-radius: 50%;
  background:
    radial-gradient(circle at 30% 22%, #fff 0 5%, rgba(255, 255, 255, 0.25) 20%, transparent 38%),
    radial-gradient(circle at 66% 76%, rgba(126, 217, 87, 0.95), transparent 56%),
    linear-gradient(160deg, #94e6ff, var(--lime, #7ed957) 55%, #0086bf);
  box-shadow:
    inset 0 -2.25rem 2.75rem rgba(0, 60, 110, 0.28),
    inset 0 0.75rem 30px rgba(255, 255, 255, 0.6),
    0 30px 60px rgba(0, 168, 232, 0.32);

  &::after {
    content: '';
    position: absolute;
    top: 7%;
    left: 18%;
    width: 52%;
    height: 28%;
    border-radius: 50%;
    background: linear-gradient(180deg, rgba(255, 255, 255, 0.75), rgba(255, 255, 255, 0));
  }
`;

// Inclui o efeito .glass (glassmorphism)
const HeroTile = styled.div`
  position: absolute;
  left: 50%;
  bottom: 0;
  transform: translateX(-4%);
  width: 9.3rem;
  padding: 0.75rem 0.75rem 0.8rem;
  border-radius: var(--radius-md, 16px);
  text-align: center;
  
  /* Efeito Glass */
  background: rgba(255, 255, 255, 0.55);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.7);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.06);

	@media(min-width: ${theme.breakpoints.lg}){
		width: 170px; 
		transform: translateX(10%);
	} 
`;

const HeroTileArt = styled.div`
  width: 8.25rem;
  margin: 0 auto 0.25rem;

	@media(min-width: ${theme.breakpoints.lg}){
		width: 96px;
	} 
`;

const HeroTileName = styled.p`
  font-weight: 700;
  font-size: 0.9rem;
  margin: 0;
`;

const HeroTileSub = styled.p`
  font-size: 0.75rem;
  color: var(--ink-soft, #555555);
  margin: 0;
`;

// Inclui o efeito .glass (glassmorphism)
const HeroChip = styled.span`
  position: absolute;
  top: 0.3rem;
  left: 0;
  padding: 0.5rem 0.8rem;
  border-radius: var(--radius-pill, 9999px);
  font-size: 0.8rem;
  font-weight: 700;

  /* Efeito Glass */
  background: rgba(255, 255, 255, 0.55);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.7);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.05);
`;

export default Hero;