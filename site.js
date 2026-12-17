const menu = document.querySelector('nav')
const toggle = document.querySelector('#toggle')
function setMenu(open) {
  menu.classList.toggle('open', open)
  toggle.setAttribute('aria-expanded', open)
}
toggle.onclick = () => setMenu(!menu.classList.contains('open'))
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) setMenu(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false)
    toggle.focus()
  }
})
const rail = document.querySelector('.rail')
const [prev, next] = document.querySelectorAll('.controls button')
function updateControls() {
  prev.disabled = rail.scrollLeft < 1
  next.disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 1
}
for (const button of [prev, next]) {
  button.onclick = () => rail.scrollBy({
    left: (rail.children[1].offsetLeft - rail.children[0].offsetLeft) * (button === next ? 1 : -1),
    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
  })
}
rail.onscroll = updateControls
new ResizeObserver(updateControls).observe(rail)
const links = [...menu.children]
function highlight() {
  const active = window.scrollY + innerHeight >= document.body.scrollHeight - 2
    ? links.at(-1)
    : links.filter(link => document.querySelector(link.hash).getBoundingClientRect().top <= 140).at(-1)
  links.forEach(link => link.classList.toggle('active', link === active))
}
window.addEventListener('scroll', highlight)
highlight()
document.querySelectorAll('a[href^="https://wa.me"]').forEach(link => link.href = document.querySelector('header .btn').href)
