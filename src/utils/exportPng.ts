export async function exportSvgToPng(
  svgElement: SVGSVGElement,
  filename: string,
  backgroundColor: string,
  scale = 2
): Promise<void> {
  const viewBox = svgElement.viewBox.baseVal;
  const width = viewBox && viewBox.width > 0 ? viewBox.width : svgElement.clientWidth || 1080;
  const height = viewBox && viewBox.height > 0 ? viewBox.height : svgElement.clientHeight || 600;

  const cloned = svgElement.cloneNode(true) as SVGSVGElement;
  cloned.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  cloned.setAttribute('xmlns:xlink', 'http://www.w3.org/1999/xlink');
  cloned.setAttribute('width', String(width));
  cloned.setAttribute('height', String(height));
  cloned.style.outline = 'none';

  // Clean any active hover/focus dimming, pinned strokes, and focus rings before serializing
  cloned.querySelectorAll('[data-sankey-focus-ring]').forEach((el) => el.remove());

  cloned.querySelectorAll('[data-default-stroke]').forEach((el) => {
    const defaultStroke = el.getAttribute('data-default-stroke');
    if (defaultStroke !== null) {
      el.setAttribute('stroke', defaultStroke);
    }
    const defaultStrokeWidth = el.getAttribute('data-default-stroke-width');
    if (defaultStrokeWidth !== null) {
      el.setAttribute('stroke-width', defaultStrokeWidth);
    }
  });

  cloned.querySelectorAll('[data-default-opacity]').forEach((el) => {
    const defaultOpacity = el.getAttribute('data-default-opacity');
    if (defaultOpacity !== null && defaultOpacity !== '') {
      el.setAttribute('opacity', defaultOpacity);
    }
    if (el instanceof SVGElement || el instanceof HTMLElement) {
      el.style.removeProperty('opacity');
    }
  });

  cloned.querySelectorAll('[data-sankey-role="link"]').forEach((el) => {
    const targetOpacity = el.getAttribute('data-default-opacity') || '0.72';
    el.setAttribute('opacity', targetOpacity);
    if (el instanceof SVGElement || el instanceof HTMLElement) {
      el.style.removeProperty('opacity');
    }
  });

  cloned
    .querySelectorAll('[data-sankey-role="node"], [data-sankey-role="label"]')
    .forEach((el) => {
      const targetOpacity = el.getAttribute('data-default-opacity') || '1';
      el.setAttribute('opacity', targetOpacity);
      if (el instanceof SVGElement || el instanceof HTMLElement) {
        el.style.removeProperty('opacity');
      }
    });

  cloned.querySelectorAll('[tabindex], [style*="outline"]').forEach((el) => {
    el.removeAttribute('tabindex');
    if (el instanceof SVGElement || el instanceof HTMLElement) {
      el.style.outline = 'none';
    }
  });

  const serializer = new XMLSerializer();
  const svgString = serializer.serializeToString(cloned);
  const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
  const svgUrl = URL.createObjectURL(svgBlob);

  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error('Failed to load serialized SVG image.'));
      image.src = svgUrl;
    });

    const canvas = document.createElement('canvas');
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Could not initialize 2D canvas context.');
    }

    ctx.fillStyle = backgroundColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.scale(scale, scale);
    ctx.drawImage(img, 0, 0, width, height);

    const pngBlob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob((blob) => resolve(blob), 'image/png', 1)
    );

    const downloadUrl = pngBlob ? URL.createObjectURL(pngBlob) : canvas.toDataURL('image/png');
    const anchor = document.createElement('a');
    anchor.href = downloadUrl;
    anchor.download = filename;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);

    if (pngBlob) {
      setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
    }
  } finally {
    URL.revokeObjectURL(svgUrl);
  }
}
