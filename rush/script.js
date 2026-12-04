// 1. Dark / light mode
var themeBtn = document.getElementById('theme-btn');

function applyTheme(dark) {
	document.body.classList.toggle('dark', dark);
	themeBtn.textContent = dark ? 'Light mode' : 'Dark mode';
	try { localStorage.setItem('dark', dark ? '1' : '0'); } catch (e) {}
}

try { applyTheme(localStorage.getItem('dark') === '1'); } catch (e) {}

themeBtn.addEventListener('click', function () {
	applyTheme(!document.body.classList.contains('dark'));
});

// 2. Filter the dish cards
var filters = document.querySelectorAll('.filter');
var cards = document.querySelectorAll('.card');

filters.forEach(function (btn) {
	btn.addEventListener('click', function () {
		var type = btn.getAttribute('data-filter');
		filters.forEach(function (b) { b.classList.remove('active'); });
		btn.classList.add('active');
		cards.forEach(function (card) {
			var show = type === 'all' || card.getAttribute('data-type') === type;
			card.classList.toggle('hidden', !show);
		});
	});
});

// 3. Mobile menu
var menuBtn = document.getElementById('menu-btn');
var links = document.getElementById('nav-links');

menuBtn.addEventListener('click', function () {
	links.classList.toggle('open');
});

links.querySelectorAll('a').forEach(function (a) {
	a.addEventListener('click', function () {
		links.classList.remove('open');
	});
});
