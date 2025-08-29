import { createGlobalStyle } from 'styled-components'

export const GlobalStyles = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
  }

  body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
    line-height: 1.6;
    color: ${props => props.theme.colors.text};
    background: ${props => props.theme.colors.background};
    overflow-x: hidden;
  }

  h1, h2, h3, h4, h5, h6 {
    font-weight: 700;
    line-height: 1.2;
    margin-bottom: 1rem;
    color: ${props => props.theme.colors.primary};
  }

  p {
    margin-bottom: 1rem;
  }

  a {
    text-decoration: none;
    color: ${props => props.theme.colors.primary};
    transition: ${props => props.theme.transitions.default};

    &:hover {
      color: ${props => props.theme.colors.accent};
    }
  }

  img {
    max-width: 100%;
    height: auto;
  }

  section {
    padding: 5rem 0;

    @media (max-width: ${props => props.theme.breakpoints.md}) {
      padding: 3rem 0;
    }
  }

  .container {
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 1.5rem;
  }

  .section-title {
    text-align: center;
    margin-bottom: 3rem;
    position: relative;

    &::after {
      content: '';
      position: absolute;
      bottom: -10px;
      left: 50%;
      transform: translateX(-50%);
      width: 60px;
      height: 3px;
      background: ${props => props.theme.colors.accent};
    }
  }

  .btn {
    display: inline-block;
    padding: 12px 28px;
    background: ${props => props.theme.colors.primary};
    color: white;
    border-radius: ${props => props.theme.borderRadius};
    font-weight: 600;
    transition: ${props => props.theme.transitions.default};
    border: none;
    cursor: pointer;

    &:hover {
      background: ${props => props.theme.colors.accent};
      transform: translateY(-2px);
      box-shadow: ${props => props.theme.shadows.md};
    }

    &-outline {
      background: transparent;
      border: 2px solid ${props => props.theme.colors.primary};
      color: ${props => props.theme.colors.primary};

      &:hover {
        background: ${props => props.theme.colors.primary};
        color: white;
      }
    }
  }
`