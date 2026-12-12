import styled, { css } from 'styled-components';

type ButtonProps = {
  $size?: 'lg';
}

const largeVariant = css`
  display: inline-grid;
  align-self: center;
  max-width: 20rem;
  width: 100%;
`;

export const Button = styled.a<ButtonProps>`
  position: relative;
  overflow: hidden;
  min-height: 3rem;
  max-width: 5rem;
  display: inline-flex;
  place-items: center;
  gap: 0.5rem;
  padding: 0.7rem 1.5rem;
  border: 1px solid rgba(255, 255, 255, 0.55);
  border-radius: var(--radius-pill, 9999px);

  font-weight: 700;
  font-size: 0.95rem;
  line-height: 1.2;
  color: var(--white, #ffffff);
  text-shadow: 0 1px 0.2rem rgba(0, 40, 70, 0.45);
  text-decoration: none;
  transition: transform 0.18s ease, box-shadow 0.18s ease, filter 0.18s ease;

	color: var(--ink-soft);
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.95), rgba(224, 242, 254, 0.7));
  box-shadow:
	var(--shadow-button),
	inset 0 1px 0 rgba(255, 255, 255, 0.6),
	inset 0 -.6rem .8rem rgba(120, 220, 255, 0.35);

	&:hover{
		transform: translateY(-.2rem); 
  	filter: brightness(1.08);
	}

	&:active{
		transform: translateY(0);
  	box-shadow: 0 3px .5rem rgba(0, 120, 190, 0.3), inset 0 .2rem 6px rgba(0, 40, 80, 0.35);
	}

  ${(props) => props.$size === 'lg' && largeVariant}
`;