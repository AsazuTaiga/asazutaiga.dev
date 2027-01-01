// Wrap Markdown images that have alt text in a <figure> and show the alt
// text as a small caption under the image. The CMS stores what the author
// types as the image "caption" in the alt attribute, so this is what makes
// those captions visible on the page. Images already inside a <figure> or
// a link are left alone, as are images with empty alt text.
export function rehypeImageCaption() {
  return (tree) => {
    const walk = (node) => {
      if (!node || !Array.isArray(node.children)) return;
      if (node.tagName !== 'figure' && node.tagName !== 'a') {
        node.children = node.children.map((child) => {
          if (child.type === 'element' && child.tagName === 'img') {
            const alt = child.properties?.alt;
            if (typeof alt === 'string' && alt.trim() !== '') {
              return {
                type: 'element',
                tagName: 'figure',
                properties: {},
                children: [
                  child,
                  {
                    type: 'element',
                    tagName: 'figcaption',
                    properties: {},
                    children: [{ type: 'text', value: alt }],
                  },
                ],
              };
            }
          }
          return child;
        });
      }
      node.children.forEach(walk);
    };
    walk(tree);
  };
}
