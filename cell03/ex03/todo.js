var list = document.getElementById('ft_list');

function saveCookie() {
	var items = [];
	for (var i = 0; i < list.children.length; i++) {
		items.push(list.children[i].textContent);
	}
	var exp = new Date();
	exp.setFullYear(exp.getFullYear() + 1);
	document.cookie = 'ft_list=' + encodeURIComponent(JSON.stringify(items))
		+ '; expires=' + exp.toUTCString() + '; path=/';
}

function addTodo(text, atTop) {
	var div = document.createElement('div');
	div.textContent = text;
	div.addEventListener('click', function () {
		if (confirm('Do you want to remove this to-do?')) {
			list.removeChild(div);
			saveCookie();
		}
	});
	if (atTop) list.insertBefore(div, list.firstChild);
	else list.appendChild(div);
}

function loadCookie() {
	var parts = document.cookie.split('; ');
	for (var i = 0; i < parts.length; i++) {
		if (parts[i].indexOf('ft_list=') === 0) {
			try {
				var items = JSON.parse(decodeURIComponent(parts[i].substring(8)));
				for (var j = 0; j < items.length; j++) addTodo(items[j], false);
			} catch (e) {}
		}
	}
}

document.getElementById('new').addEventListener('click', function () {
	var text = prompt('New TO DO:');
	if (text !== null && text.trim() !== '') {
		addTodo(text.trim(), true);
		saveCookie();
	}
});

loadCookie();