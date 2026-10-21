import React, { useEffect, useRef, useState } from 'react';
import mermaid from 'mermaid';
import { motion } from 'motion/react';

mermaid.initialize({
  startOnLoad: false,
  theme: 'dark',
  securityLevel: 'loose',
  fontFamily: 'JetBrains Mono',
  themeVariables: {
    primaryColor: '#09090b',
    primaryTextColor: '#38bdf8',
    primaryBorderColor: '#38bdf8',
    lineColor: '#38bdf8',
    secondaryColor: '#18181b',
    tertiaryColor: '#27272a',
  },
});

interface MermaidDiagramProps {
  chart: string;
}

export const MermaidDiagram: React.FC<MermaidDiagramProps> = ({ chart }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [svgContent, setSvgContent] = useState<string>('');

  useEffect(() => {
    let isMounted = true;

    const renderDiagram = async () => {
      try {
        if (containerRef.current && chart) {
          const id = `mermaid-${Math.random().toString(36).substr(2, 9)}`;
          const { svg } = await mermaid.render(id, chart);
          if (isMounted) {
            setSvgContent(svg);
          }
        }
      } catch (error) {
        console.error('Mermaid rendering error:', error);
      }
    };

    renderDiagram();

    return () => {
      isMounted = false;
    };
  }, [chart]);

  return (
    <motion.div
      initial={{ opacity: 0, filter: 'blur(10px)' }}
      animate={{ opacity: 1, filter: 'blur(0px)' }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="w-full h-full flex items-center justify-center p-4 overflow-auto"
    >
      <div
        ref={containerRef}
        dangerouslySetInnerHTML={{ __html: svgContent }}
        className="mermaid-container [&>svg]:max-w-full [&>svg]:max-h-[36vh] [&>svg]:h-auto"
      />
    </motion.div>
  );
};
