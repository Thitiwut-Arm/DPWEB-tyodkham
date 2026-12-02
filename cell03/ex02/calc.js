document.getElementById('calc').addEventListener('submit', function (e) {
	e.preventDefault();
	var l = document.getElementById('left').value.trim();
	var r = document.getElementById('right').value.trim();
	var op = document.getElementById('op').value;

	if (!/^\d+$/.test(l) || !/^\d+$/.test(r)) {
		alert('Error :(');
		return;
	}
	l = parseInt(l, 10);
	r = parseInt(r, 10);

	if ((op === '/' || op === '%') && r === 0) {
		alert("It's over 9000!");
		return;
	}

	var result;
	if (op === '+') result = l + r;
	else if (op === '-') result = l - r;
	else if (op === '*') result = l * r;
	else if (op === '/') result = l / r;
	else result = l % r;

	console.log(result);
	alert(result);
});

setInterval(function () {
	alert('Please, use me...');
}, 30000);