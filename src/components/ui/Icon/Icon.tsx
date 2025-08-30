import React, { useState, useEffect } from 'react';
import './Icon.scss';

interface IconProps {
  name: string;
  size?: 'small' | 'medium' | 'large';
  color?: string;
  className?: string;
  onClick?: () => void;
}

const Icon: React.FC<IconProps> = ({
  name,
  size = 'medium',
  color,
  className = '',
  onClick
}) => {
  const sizePx = size === 'small' ? 16 : size === 'large' ? 32 : 20;
  const [svgContent, setSvgContent] = useState<string>('');

  useEffect(() => {
    const loadSvg = async () => {
      try {
        const response = await fetch(process.env.PUBLIC_URL + `/icons/${name}.svg`);
        const svgText = await response.text();
        setSvgContent(svgText);
      } catch (error) {
        console.error(`Failed to load icon: ${name}`, error);
        // Fallback icon
        setSvgContent('<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>');
      }
    };

    loadSvg();
  }, [name]);

  // Создаем DOM элемент из SVG строки и заменяем fill на currentColor
  const createSvgElement = () => {
    const div = document.createElement('div');
    div.innerHTML = svgContent;
    const svg = div.querySelector('svg');
    
    if (svg) {
      // Устанавливаем размеры
      svg.setAttribute('width', sizePx.toString());
      svg.setAttribute('height', sizePx.toString());
      
      // Заменяем все fill атрибуты на currentColor
      const paths = svg.querySelectorAll('path, rect, circle, polygon');
      paths.forEach(path => {
        if (path.getAttribute('fill') && path.getAttribute('fill') !== 'none') {
          path.setAttribute('fill', 'currentColor');
        }
      });
      
      return svg.outerHTML;
    }
    
    return svgContent;
  };

  return (
    <span
      className={`icon icon--${size} ${className}`}
      style={{ color }}
      onClick={onClick}
      dangerouslySetInnerHTML={{ __html: createSvgElement() }}
    />
  );
};

export default Icon;
