const destinationsNav = document.querySelector('.menucont .destination');
const popout = document.getElementById('destinationsPopout');
const storiesNav = document.querySelector('.menucont .stories');
const storiesPopout = document.getElementById('storiesPopout');

// Always show popout when hovered or focused, but do NOT auto-hide on mouseleave
if (destinationsNav && popout) {
  destinationsNav.addEventListener('mouseenter', () => {
    popout.style.display = 'flex';
    storiesPopout.style.display = 'none';
  });
  destinationsNav.addEventListener('focus', () => {
    popout.style.display = 'flex';
  });
  // Remove mouseleave and popout mouseleave handlers
}

if (storiesNav && storiesPopout) {
  storiesNav.addEventListener('mouseenter', () => {
    storiesPopout.style.display = 'flex';
    popout.style.display = 'none';
  });
  storiesNav.addEventListener('focus', () => {
    storiesPopout.style.display = 'flex';
  });
}

// Hide popouts when clicking elsewhere
document.addEventListener('click', (e) => {
  if (popout && !popout.contains(e.target) && !destinationsNav.contains(e.target)) {
    popout.style.display = 'none';
  }
  if (storiesPopout && !storiesPopout.contains(e.target) && !storiesNav.contains(e.target)) {
    storiesPopout.style.display = 'none';
  }
});

function openSearch() {
  document.querySelector('.search-label').style.display = 'none';
  document.querySelector('.search-box').style.display = 'block';
}

function closeSearch() {
  document.querySelector('.search-box').style.display = 'none';
  document.querySelector('.search-label').style.display = 'inline';
}

function openLogin() {
  document.getElementById('login-modal').style.display = 'flex';
  document.body.classList.add('modal-open');
}
function closeLogin() {
  document.getElementById('login-modal').style.display = 'none';
  document.body.classList.remove('modal-open');
}
// Optional: Close modal on outside click
window.onclick = function (event) {
  const modal = document.getElementById('login-modal');
  if (event.target === modal) closeLogin();
}

window.addEventListener('scroll', function () {
  const btn = document.getElementById('backToTop');
  if (window.scrollY > 200) {
    btn.classList.add('show');
  } else {
    btn.classList.remove('show');
  }
});
document.getElementById('backToTop').onclick = function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

const container = document.getElementById('cardsContainer');
const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');

const scrollAmount = container.offsetWidth * 1;

nextBtn.addEventListener('click', () => {
  container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
});

prevBtn.addEventListener('click', () => {
  container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
});