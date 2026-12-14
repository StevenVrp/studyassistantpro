(() => {
  const panel = document.querySelector('.resume');
  if (/Mac|iPhone|iPad/.test(navigator.platform)) document.querySelector('kbd').textContent = '⌘ K';
  function read(key) {
    try {
      const data = JSON.parse(localStorage.getItem(key));
      return Array.isArray(data) ? data.filter(Boolean) : [];
    } catch { return []; }
  }
  function refresh() {
    const tasks = read('tasks').filter(t => !t.completed).length;
    const due = read('studyAssistant.cards.v1').filter(c => c.due <= Date.now()).length;
    const mistakes = read('studyAssistant.journal.v1').filter(e => !e.resolved).length;
    const recent = read('atlas.recent')[0];
    const links = [];
    function add(path, title) {
      const a = document.createElement('a');
      a.href = path;
      a.textContent = title+' →';
      links.push(a);
    }
    if (tasks) add('desk/#tasks',tasks+' open task'+(tasks===1?'':'s'));
    if (due) add('desk/#flashcards',due+(due===1?' card':' cards')+' due');
    if (mistakes) add('desk/#journal',mistakes+(mistakes===1?' mistake':' mistakes')+' to review');
    if (typeof recent === 'string') add('equationarium/#'+encodeURIComponent(recent),'Resume physics');
    const heading = document.createElement('strong');
    heading.textContent = 'Continue studying';
    panel.hidden = !links.length;
    panel.replaceChildren(heading,...links);
  }
  refresh();
  window.addEventListener('pageshow',refresh);
  window.addEventListener('storage',refresh);
  document.addEventListener('visibilitychange',refresh);
  setInterval(() => { if (!document.hidden) refresh(); },60000);
})();
