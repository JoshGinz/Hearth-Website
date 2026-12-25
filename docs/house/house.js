// The phone menu and the appliances. If this file can’t load, .plain in house.css takes over.
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

const top_ = $('.top'), menu = $('.menu', top_);
const show = open => { top_.classList.toggle('open', open); menu.setAttribute('aria-expanded', String(open)); };
menu.onclick = () => show(!top_.classList.contains('open'));
document.addEventListener('pointerdown', e => { if (!e.target.closest('.menu, .links')) show(false); });
$$('.links a', top_).forEach(a => a.addEventListener('click', () => show(false)));
top_.addEventListener('focusout', e => { if (e.relatedTarget && !top_.contains(e.relatedTarget)) show(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && top_.classList.contains('open')) { show(false); menu.focus(); } });

// Open an appliance to read its record. The door and the note work too, so you can push a door shut.
$$('.ap > button').forEach(b => b.onclick = () => b.setAttribute('aria-expanded', String(b.parentElement.classList.toggle('on'))));
$$('.ap .door, .ap > .slip').forEach(d => d.onclick = () => $('button', d.closest('.ap')).click());
