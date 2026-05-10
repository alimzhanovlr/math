import React, { useEffect, useMemo, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { colors } from '../theme/colors';

interface MathTextProps {
  content: string;
  fontSize?: number;
  color?: string;
  align?: 'left' | 'center';
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildHtml(
  content: string,
  fontSize: number,
  color: string,
  align: 'left' | 'center',
  originTag: string,
): string {
  const escaped = escapeHtml(content).replace(/\n/g, '<br/>');
  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css" />
<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js"></script>
<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js"
  onload="renderAll()"></script>
<style>
  html, body {
    margin: 0;
    padding: 0;
    background: transparent;
    color: ${color};
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
    font-size: ${fontSize}px;
    line-height: 1.55;
    text-align: ${align};
    overflow: hidden;
  }
  #root { padding: 0; word-wrap: break-word; }
  .katex { font-size: 1em; }
  .katex-display { margin: 0.6em 0; }
</style>
</head>
<body>
<div id="root">${escaped}</div>
<script>
  var TAG = ${JSON.stringify(originTag)};
  function postHeight() {
    var h = document.documentElement.scrollHeight || document.body.scrollHeight;
    parent && parent.postMessage({ mathTextHeight: h, tag: TAG }, '*');
  }
  function renderAll() {
    try {
      renderMathInElement(document.getElementById('root'), {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false }
        ],
        throwOnError: false,
        strict: 'ignore'
      });
    } catch (e) {}
    postHeight();
    setTimeout(postHeight, 50);
    setTimeout(postHeight, 300);
  }
  window.addEventListener('load', function(){ setTimeout(renderAll, 0); });
  window.addEventListener('resize', postHeight);
</script>
</body>
</html>`;
}

let tagCounter = 0;

export function MathText({
  content,
  fontSize = 16,
  color = colors.textPrimary,
  align = 'left',
}: MathTextProps) {
  const [height, setHeight] = useState(fontSize * 1.6);
  const tagRef = useRef<string>('');
  if (!tagRef.current) {
    tagCounter += 1;
    tagRef.current = `mt-${tagCounter}`;
  }

  const html = useMemo(
    () => buildHtml(content, fontSize, color, align, tagRef.current),
    [content, fontSize, color, align],
  );

  useEffect(() => {
    const handler = (e: MessageEvent) => {
      const data = e.data as { mathTextHeight?: number; tag?: string } | null;
      if (!data || typeof data !== 'object') return;
      if (data.tag !== tagRef.current) return;
      const h = Number(data.mathTextHeight);
      if (!Number.isNaN(h) && h > 0 && Math.abs(h - height) > 1) {
        setHeight(h);
      }
    };
    window.addEventListener('message', handler);
    return () => window.removeEventListener('message', handler);
  }, [height]);

  return (
    <View style={[styles.container, { height }]}>
      {React.createElement('iframe', {
        srcDoc: html,
        style: {
          width: '100%',
          height: '100%',
          border: 0,
          background: 'transparent',
          display: 'block',
        },
        scrolling: 'no',
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: 'transparent',
  },
});
