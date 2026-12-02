$(function () {
	var $list = $('#ft_list');

	function saveCookie() {
		var items = $list.children().map(function () {
			return $(this).text();
		}).get();
		var exp = new Date();
		exp.setFullYear(exp.getFullYear() + 1);
		document.cookie = 'ft_list=' + encodeURIComponent(JSON.stringify(items))
			+ '; expires=' + exp.toUTCString() + '; path=/';
	}

	function addTodo(text, atTop) {
		var $div = $('<div>').text(text).on('click', function () {
			if (confirm('Do you want to remove this to-do?')) {
				$div.remove();
				saveCookie();
			}
		});
		if (atTop) $list.prepend($div);
		else $list.append($div);
	}

	var parts = document.cookie.split('; ');
	$.each(parts, function (i, p) {
		if (p.indexOf('ft_list=') === 0) {
			try {
				var items = JSON.parse(decodeURIComponent(p.substring(8)));
				$.each(items, function (j, t) { addTodo(t, false); });
			} catch (e) {}
		}
	});

	$('#new').click(function () {
		var text = prompt('New TO DO:');
		if (text !== null && text.trim() !== '') {
			addTodo(text.trim(), true);
			saveCookie();
		}
	});
});