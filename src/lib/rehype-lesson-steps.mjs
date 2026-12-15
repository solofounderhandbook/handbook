// Turns a lesson's Markdown into clickable steps.
// Every "## Heading" starts a new <section class="step">, so lessons stay plain
// Markdown for coding agents while people get one step at a time on the site.
// A heading that starts with "The story" gets the story style.

export function rehypeLessonSteps() {
  return (tree, file) => {
    const path = String(file?.path || file?.history?.[0] || '').replace(/\\/g, '/');
    if (!path.includes('/content/modules/')) return;

    const out = [];
    let current = null;
    let index = 0;
    for (const node of tree.children) {
      if (node.type === 'element' && node.tagName === 'h2') {
        index += 1;
        const title = textOf(node).trim();
        const isStory = /^the story/i.test(title);
        current = {
          type: 'element',
          tagName: 'section',
          properties: {
            className: isStory ? ['step', 'step-story'] : ['step'],
            dataStep: String(index),
            dataTitle: title,
          },
          children: [node],
        };
        out.push(current);
      } else if (current) {
        current.children.push(node);
      } else {
        out.push(node);
      }
    }
    tree.children = out;
  };
}

function textOf(node) {
  if (node.type === 'text') return node.value;
  return (node.children || []).map(textOf).join('');
}
