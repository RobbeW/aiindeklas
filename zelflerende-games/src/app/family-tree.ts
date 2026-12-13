type Node = { id: string; title: string; detail: string; href: string; group: string; links?: { title: string; href: string }[] };
type Track = { path: string; title: string; items: Node[] };
type Tree = { hub: string; title: string; intro: string; tracks: Track[] };

const escape = (text: string) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');

export function renderTree(data: Tree, current: string, prefix = '') {
  let marked = false;
  function card(item: Node) {
    const active = !marked && item.id === current;
    if (active) marked = true;
    const label = '<strong>' + escape(item.title) + '</strong><span>' + escape(item.detail) + '</span>';
    const classes = prefix + 'tree-node' + (active ? ' current' : '');
    if (item.links?.length) {
      const links = item.links.map(link => '<a href="' + escape(link.href) + '">' + escape(link.title) + '</a>');
      return '<div class="' + classes + ' rw-topics"><strong>' + escape(item.title) + '</strong>' + links.join('') + '</div>';
    }
    if (!item.href) return '<div class="' + classes + ' planned">' + label + '</div>';
    return '<a class="' + classes + '" href="' + escape(item.href) + '"' +
      (active ? ' aria-current="page"' : '') + '>' + label + '</a>';
  }
  const branches = data.tracks.map(track =>
    '<div class="rw-branch"><a class="rw-title" href="' + escape(track.path) + '">' + escape(track.title) + '</a>\n' +
    track.items.map(card).join('\n') + '</div>'
  );
  return '<nav class="' + prefix + 'family-tree rw-tracks" aria-label="' + escape(data.title) + '">\n' +
    '<div class="' + prefix + 'tree-root"><a class="' + prefix + 'tree-node root" href="' + escape(data.hub) +
    '"><strong>Robbe Wulgaert</strong><span>' + escape(data.title) + '</span></a></div>\n' +
    '<div class="rw-branches">' + branches.join('\n') + '</div></nav>';
}
