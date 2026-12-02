function randomColor() {
	var n = Math.floor(Math.random() * 0x1000000);
	return '#' + n.toString(16).padStart(6, '0');
}

$(function () {
	$('#btn').click(function () {
		$('body').css('background-color', randomColor());
	});
});