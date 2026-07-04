import { styled } from "styled-components";

export const StyledNav = styled.nav`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: flex-start;
  gap: 10px;
  width: 100%;
  max-width: 640px;

  button {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    color: #fff;
    padding: 4px 6px;
    min-width: 56px;
    transition: color 0.2s ease, transform 0.2s ease;

    .icon {
      display: flex;
      font-size: 24px;
      line-height: 1;
    }

    .label {
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.5px;
    }

    &.menu {
      .icon {
        border: 2px solid rgba(255, 255, 255, 0.7);
        border-radius: 8px;
        padding: 4px 8px;
      }
      .label {
        display: none;
      }
    }

    &:hover {
      color: ${(props) => props.theme.colors.lime};
      transform: translateY(-2px);
    }

    &.active {
      color: ${(props) => props.theme.colors.lime};
    }
  }
`;
