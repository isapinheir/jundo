import { Link } from 'react-router';
import styled from "styled-components";
import theme from '../theme'
import logo from '../assets/logo.png'

export default function Navbar() {
  return (
    <Header>
      <Link to="/">
        <Logo src={logo} aria-hidden="true"></Logo>
        <LogoName>Jundo</LogoName>
      </Link>

      <Nav>
        <Link to="/">
          <NavDiv>
            <Icon viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 11.5 12 5l8 6.5V19a1 1 0 0 1-1 1h-4v-5H9v5H5a1 1 0 0 1-1-1z"/></Icon>
            <IconText>Home</IconText>
          </NavDiv>
        </Link>
        <Link to="/produtos">
          <NavDiv>
            <Icon viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="4" y="4" width="6.5" height="6.5" rx="2"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="2"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="2"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="2"/></Icon>
            <IconText>Produtos</IconText>
          </NavDiv>
        </Link>
        <Link to="/carrinho">
          <NavDiv>
            <Icon viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 8h12l1 12H5z"/><path d="M9 8a3 3 0 0 1 6 0"/></Icon>
            <IconText>Carrinho</IconText>
            <IconCounter>0</IconCounter>
          </NavDiv>
        </Link>
      </Nav>
  	</Header>
  );
}
const Header = styled.header` // not centralized??
  position: fixed;
  top: 1.3rem; left: 0; right: 0;
  z-index: 10;
  padding: 0 var(--gutter);
  margin-bottom: var(--gutter);
  max-width: var(--container);
  min-height: 4rem;
  border-radius: var(--radius-lg);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: .5rem;  

  // glass effect
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  box-shadow: var(--shadow-soft), var(--glass-inset);
  -webkit-backdrop-filter: var(--glass-blur);
  backdrop-filter: var(--glass-blur);
`
const Logo = styled.img `
  width: 3rem;
  height: auto;
`
const LogoName = styled.span `
  display: none;
  place-items: center;
  text-decoration: none;
  font-weight: 800;
  font-size: 1.15rem;
  letter-spacing: -0.02em;
  gap: .5rem;

  @media(min-width: ${theme.breakpoints.sm}){
    display: inline-flex;
  }
`
const Nav = styled.nav `
  display: flex; 
  align-items: center; 
  gap: .3rem; 
`
const NavDiv = styled.div `
  position: relative;
  display: inline-flex;
  min-height: 2.7rem;
  min-width: 2.7rem;
  place-items: center;
  padding: 0 .3rem;
  border-radius: var(--radius-sm);
  gap: .5rem;
  text-decoration: none;
  font-size: 0.9rem;
  color: var(--ink);
  transition: background 0.2s, box-shadow 0.2s;

  &:hover{
    background: var(--green-gradient-color1);
  }
  &[aria-current='page']{
    background: linear-gradient(180deg, var(--green-gradient-color1), var(--green-gradient-color2));
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.9), inset 0 0 0 1px rgba(0, 168, 232, 0.28);
    color: var(--lime-deep);
    font-weight: 600;
  } 

  @media(min-width: ${theme.breakpoints.sm}){
    padding: .8rem;
  }
`
const Icon = styled.svg `
  width: 1.5rem;
  height: 1.5rem;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
`
const IconText = styled.span `
	display: none;
  text-transform: uppercase;
  letter-spacing: .3rem;

  @media(min-width: ${theme.breakpoints.md}){
    display: inline-block;
  }
`
const IconCounter = styled.span `
  min-width: 1.3rem;
  height: 1.3rem;
  padding: 0 6px;
  border-radius: .9rem;
  display: inline-flex;
  place-items: center;
  font-size: 0.75rem;
  font-weight: 800;
  line-height: 1;
  color: #0f3a0a;
  background: linear-gradient(180deg, #c4f5a3, var(--lime-deep));
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.8), 0 .2rem 6px rgba(62, 154, 34, 0.35);

  &.is-bump {
    animation: bump 0.45s cubic-bezier(0.3, 1.6, 0.5, 1);
  }
`