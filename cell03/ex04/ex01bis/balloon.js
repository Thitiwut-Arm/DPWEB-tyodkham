$(function () {
	var colors = ['red', 'green', 'blue'];
	var index = 0;
	var size = 200;
	var $balloon = $('#balloon');

	function render() {
		$balloon.css({
			width: size + 'px',
			height: size + 'px',
			'background-color': colors[index]
		});
	}

	$balloon.on('click', function () {
		size += 10;
		index = (index + 1) % 3;
		if (size > 420) {
			size = 200;
			index = 0;
		}
		render();
	});

	$balloon.on('mouseleave', function () {
		size = Math.max(200, size - 5);
		index = (index + 2) % 3;
		render();
	});
});