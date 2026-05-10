import React, { useMemo, useState } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { WebView, WebViewMessageEvent } from 'react-native-webview';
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
): string {
  const escaped = escapeHtml(content).replace(/\n/g, '<br/>');
  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />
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
  }
  #root {
    padding: 0;
    word-wrap: break-word;
  }
  .katex { font-size: 1em; }
  .katex-display { margin: 0.6em 0; }
</style>
</head>
<body>
<div id="root">${escaped}</div>
<script>
  function postHeight() {
    var h = document.documentElement.scrollHeight || document.body.scrollHeight;
    window.ReactNativeWebView && window.ReactNativeWebView.postMessage(String(h));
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

export function MathText({
  content,
  fontSize = 16,
  color = colors.textPrimary,
  align = 'left',
}: MathTextProps) {
  const [height, setHeight] = useState(fontSize * 1.6);
  const html = useMemo(
    () => buildHtml(content, fontSize, color, align),
    [content, fontSize, color, align],
  );

  const onMessage = (event: WebViewMessageEvent) => {
    const h = Number(event.nativeEvent.data);
    if (!Number.isNaN(h) && h > 0 && Math.abs(h - height) > 1) {
      setHeight(h);
    }
  };

  return (
    <View style={[styles.container, { height }]}>
      <WebView
        originWhitelist={['*']}
        source={{ html }}
        onMessage={onMessage}
        style={styles.webview}
        scrollEnabled={false}
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        androidLayerType={Platform.OS === 'android' ? 'hardware' : undefined}
        setSupportMultipleWindows={false}
        javaScriptEnabled
        domStorageEnabled
        backgroundColor="transparent"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: 'transparent',
  },
  webview: {
    flex: 1,
    backgroundColor: 'transparent',
  },
});
