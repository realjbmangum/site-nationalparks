interface HastNode {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
}

/** Wrap markdown tables so wide comparison grids can scroll on small screens. */
export function rehypeWrapTables() {
  return (tree: HastNode) => {
    wrapTables(tree);
  };
}

/** Drop the markdown H1 because the article template already renders the title. */
export function rehypeDropLeadingH1() {
  return (tree: HastNode) => {
    if (!tree.children) return;
    const index = tree.children.findIndex(
      (child) => child.type === 'element' && child.tagName === 'h1'
    );
    if (index === -1) return;
    const leading = tree.children.slice(0, index);
    const onlyWhitespace = leading.every(
      (child) => child.type === 'text' && !(child.value || '').trim()
    );
    if (onlyWhitespace) tree.children.splice(index, 1);
  };
}

function wrapTables(node: HastNode): void {
  if (!node.children) return;

  for (let i = 0; i < node.children.length; i++) {
    const child = node.children[i];
    if (child.type === 'element' && child.tagName === 'table') {
      node.children[i] = {
        type: 'element',
        tagName: 'div',
        properties: { className: ['guide-table-wrap'] },
        children: [child],
      };
      continue;
    }
    wrapTables(child);
  }
}
