import { Link } from 'react-router';
import styled, { css } from 'styled-components';
import theme from '../theme';

type IconVariant = 'jade' | 'lotus' | 'neko';

type CategoryCardProps = {
  category: string;
  description: string;
  to?: string;
  $iconVariant?: IconVariant;
};

const jade = css`
  background: linear-gradient(160deg, #6fb344, #cff5c7 55%, #4fb32b);
`;

const lotus = css`
  background: linear-gradient(160deg, #de8ff0, #f5c7e1 55%, #b32b8f);
`;

const neko = css`
  background: linear-gradient(160deg, #f0bc8f, #f5dac7 55%, #b3562b);
`;

export function CategoryCard({
  category,
  description,
  to = '/produtos',
  $iconVariant,
}: CategoryCardProps) {
  return (
    <Card to={to} data-category={category}>
      <IconBubble $iconVariant={$iconVariant} aria-hidden="true" />

      <CardTitle>{category}</CardTitle>
      <CardDescription>{description}</CardDescription>

      <CardMore>
        Ver Produtos <span aria-hidden="true">→</span>
      </CardMore>
    </Card>
  );
}

const Card = styled(Link)`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.5rem;
  padding: 26px 2.25rem;
  border-radius: var(--radius-lg);
  text-decoration: none;
  color: inherit;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
  ${theme.styles.glass};

  &:hover {
    transform: translateY(-0.25rem);
    box-shadow:
      var(--shadow-lift, 0 16px 32px rgba(0, 0, 0, 0.08)),
      var(--glass-inset, inset 0 1px 0 rgba(255, 255, 255, 0.8));
  }
`;

type IconBubbleProps = {
  $iconVariant?: IconVariant;
};

const IconBubble = styled.span<IconBubbleProps>`
  width: 3.25rem;
  height: 3.25rem;
  border-radius: 50%;
  display: grid;
  place-items: center;
  position: relative;
  overflow: hidden;
  box-shadow:
    inset 0 -6px 0.6rem rgba(0, 60, 110, 0.18),
    0 0.5rem 1rem rgba(0, 168, 232, 0.28);
  background: linear-gradient(160deg, #44afb3, #c7eef5 55%, #2b98b3);

  ${({ $iconVariant }) => $iconVariant === 'jade' && jade};
  ${({ $iconVariant }) => $iconVariant === 'lotus' && lotus};
  ${({ $iconVariant }) => $iconVariant === 'neko' && neko};
`;

const CardTitle = styled.h3`
  margin-top: 0.6rem;
  font-size: 1.25rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  margin-bottom: 0;
`;

const CardDescription = styled.p`
  color: var(--ink-soft);
  font-size: 0.95rem;
  margin: 0;
`;

const CardMore = styled.span`
  margin-top: auto;
  padding-top: 0.6rem;
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--lime-deep);
`;

export default CategoryCard;