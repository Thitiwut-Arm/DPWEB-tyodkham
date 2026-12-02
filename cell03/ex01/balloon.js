var balloon = document.getElementById('balloon');
var colors = ['red', 'green', 'blue'];
var index = 0;
var size = 200;

function render() {
	balloon.style.width = size + 'px';
	balloon.style.height = size + 'px';
	balloon.style.backgroundColor = colors[index];
}

balloon.addEventListener('click', function () {
	size += 10;
	index = (index + 1) % 3;
	if (size > 420) {
		size = 200;
		index = 0;
	}
	render();
});

balloon.addEventListener('mouseleave', function () {
	size = Math.max(200, size - 5);
	index = (index + 2) % 3;
	render();
});