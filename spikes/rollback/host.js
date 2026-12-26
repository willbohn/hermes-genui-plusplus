// Minimal SDK boundary for the released plugin. The Python driver supplies the real REST routes.
import { createRoot } from 'react-dom/client';
import plugin from './hermes_genui/desktop/plugin.js';

const tags = [];
plugin.register({
  register(entry) {
    if (entry.area === 'transcript' && entry.data.name === 'blocks') tags.push(entry);
    return () => {};
  },
  setInterval() {}, // No background polls after registration.
  async rest(path, init = {}) {
    const result = await window.requestPlugin(path, init.method ?? 'GET', init.body, init.sessionId);
    if (init.method === 'PUT' && result.ok) window.saves = (window.saves ?? 0) + 1;
    return result;
  },
});
if (tags.length !== 1 || tags[0].id !== 'hermes-genui-tag') throw Error('Expected one blocks directive');
window.openBoard = (id) => {
  const root = createRoot(document.body.appendChild(document.createElement('main')));
  root.render(tags[0].data.render({ attrs: { id }, sessionId: 'synthetic', streaming: false }));
};
