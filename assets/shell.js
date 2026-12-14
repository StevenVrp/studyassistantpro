(() => {
  const mount = document.querySelector('[data-shell]');
  const { root, page } = mount.dataset;
  const pages = [['Overview',''],['Study desk','desk/'],['Periodic table','elements/'],['Equationarium','equationarium/']];
  const links = pages.map(([label,path]) =>
    '<a href="'+root+path+'"'+(label===page?' aria-current="page"':'')+'>'+label+'</a>').join('');
  mount.innerHTML = `
    <a class="suite-skip" href="#workspace">Skip to workspace</a>
    <header class="mast"><div class="mast-inner">
      <a class="mast-brand" href="${root}" aria-label="Study Assistant Pro home"><svg viewBox="-20 -20 40 40" fill="none" stroke="currentColor" aria-hidden="true"><ellipse rx="18" ry="9.7" transform="rotate(0)"/><ellipse rx="18" ry="9.7" transform="rotate(15)"/><ellipse rx="18" ry="9.7" transform="rotate(30)"/><ellipse rx="18" ry="9.7" transform="rotate(45)"/><ellipse rx="18" ry="9.7" transform="rotate(60)"/><ellipse rx="18" ry="9.7" transform="rotate(75)"/><ellipse rx="18" ry="9.7" transform="rotate(90)"/><ellipse rx="18" ry="9.7" transform="rotate(105)"/><ellipse rx="18" ry="9.7" transform="rotate(120)"/><ellipse rx="18" ry="9.7" transform="rotate(135)"/><ellipse rx="18" ry="9.7" transform="rotate(150)"/><ellipse rx="18" ry="9.7" transform="rotate(165)"/></svg><span>Singularity Lab</span></a>
      <nav aria-label="Workspaces" id="workspaces">${links}</nav>
      <div class="mast-end"><button aria-label="Search study tools" data-find><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/></svg></button>
      <button class="menu" aria-label="Navigation menu" aria-controls="workspaces" aria-expanded="false"><svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7"><path d="M2 8h20M2 16h20"/></svg></button></div>
    </div></header>`;
  const footer = document.createElement('footer');
  footer.className = 'suite-end';
  footer.innerHTML = '<nav aria-label="Footer"><a href="https://www.singularitylabgroup.org/home/">Singularity Lab <svg aria-hidden="true" width="1em" height="1em" style="vertical-align:-.14em" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M5 19 19 5M5 5h14v14"/></svg></a><a href="'+root+'about/">About</a></nav>';
  document.querySelector('main').after(footer);
  const menu = mount.querySelector('.menu');
  function expand(value) {
    menu.setAttribute('aria-expanded', String(value));
    mount.querySelector('nav').classList.toggle('expanded',value);
  }
  menu.onclick = () => expand(menu.getAttribute('aria-expanded') !== 'true');
  document.addEventListener('click', e => { if (!menu.contains(e.target)) expand(false); });
  mount.addEventListener('focusout', e => { if (e.relatedTarget && !mount.contains(e.relatedTarget)) expand(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      expand(false);
      menu.focus();
    }
  });
  const desk = ['Tasks','Flashcards','Mistake journal','Focus timer','Reminders','Statistics'];
  const routes = ['tasks','flashcards','journal','timer','reminders','stats'];
  async function getElements() {
    if (typeof elements === 'undefined') {
      await new Promise((resolve,reject) => {
        const script = document.createElement('script');
        script.onload = resolve;
        script.onerror = reject;
        script.src = root+'elements/data.js';
        document.head.append(script);
      });
    }
    return elements;
  }
  createFinder({
    placeholder: 'Search tools, elements, and experiments',
    shortcuts: [
      ...pages.slice(1).map(([label,path]) => [label,root+path,'Workspace']),
      ...desk.map((label,i)=>[label,root+'desk/#'+routes[i],'Study desk']),
      ['Fluoride formulas',root+'#formula','Chemistry']
    ],
    async load() {
      const [atoms, {labs}] = await Promise.all([getElements(), import('../physics-atlas/lib/registry.mjs')]);
      return [
        ...atoms.map(e => [e.name+' ('+e.sym+')',root+'elements/#'+e.sym,'Element '+e.z,e.sym+'|'+e.z+'|'+e.name]),
        ...labs.map(l => [l.title,root+'equationarium/#'+l.id,'Physics',l.id+'|'+l.intro])
      ];
    }
  });
})();
