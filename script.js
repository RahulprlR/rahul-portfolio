const toggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
function closeMenu() {
  toggle.setAttribute('aria-expanded', 'false');
  navigation.classList.remove('open');
}
toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') !== 'true';
  toggle.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('open', open);
});
navigation.addEventListener('click', event => {
  if (event.target.closest('a')) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    toggle.focus();
  }
});

const components = {
  turbine: ['Wind turbine', 'Practical exposure to Goldwind 5.3 MW wind turbines, erection, electrical activities, megger testing and commissioning support.'],
  transformer: ['Transformer', 'Transformers are part of Rahul’s electrical engineering skill set.'],
  panel: ['LV panels', 'Skills include low-voltage power distribution and control panels, DG supply and motor control.'],
  cables: ['Cables', 'Skills include power cable megger testing, cable termination and fault diagnosis.']
};
document.querySelectorAll('[data-component]').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-component]').forEach(item => {
      const selected = item === button;
      item.classList.toggle('active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    const [title, description] = components[button.dataset.component];
    document.querySelector('#component-title').textContent = title;
    document.querySelector('#component-description').textContent = description;
  });
});
