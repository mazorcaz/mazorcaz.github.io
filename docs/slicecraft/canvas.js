// canvas.js

window.canvas = {};
onload(function() {
	canvas.el = document.getElementById('c');
	canvas.el.style.position = 'absolute';
	canvas.el.style.left = '0px';
	canvas.el.style.top = '0px';
	canvas.el.style.width = '100vw';
	canvas.el.style.height = '100vh';
	canvas.ctx = canvas.el.getContext('2d');
	document.body.appendChild(canvas.el);
});

canvas.resize = function() {
	canvas.w = window.innerWidth;
	canvas.h = window.innerHeight;
	canvas.s = Math.min(canvas.w, canvas.h);
	canvas.el.width = canvas.w;
	canvas.el.height = canvas.h;
}
window.addEventListener('resize', canvas.resize);
onload(canvas.resize);

canvas.mx = 0;
canvas.my = 0;
window.addEventListener('mousemove', function(e) {
	canvas.mx = e.clientX;
	canvas.my = e.clientY;
});

canvas.ml = false;
canvas.mr = false;
window.addEventListener('mousedown', function(e) {
	if (e.button == 0) canvas.ml = true;
	else if (e.button == 2) canvas.mr = true;
});
window.addEventListener('mouseup', function(e) {
	if (e.button == 0) canvas.ml = false;
	else if (e.button == 2) canvas.mr = false;
});

canvas.clear = function() {
	canvas.ctx.clearRect(0, 0, canvas.w, canvas.h);
}

function drawcell(x, y) {
	canvas.ctx.fillStyle = 'red';
	canvas.ctx.strokeStyle = 'black';
	canvas.ctx.fillRect(Math.floor(x) * 10, Math.floor(y) * 10, 10, 10);
	canvas.ctx.strokeRect(Math.floor(x) * 10, Math.floor(y) * 10, 10, 10);
}

function fatline(sx, sy, ex, ey) {
	let w = ex - sx;
	let h = ey - sy;
	
	let x = sx;
	let y = sy;
	while ((w > 0 ? x <= ex : x >= ex) && (h > 0 ? y <= ey : y >= ey)) {
		drawcell(x, y);
		
		let nx = w > 0 ? Math.floor(x) + 1 : Math.ceil(x) - 1;
		let ny = h > 0 ? Math.floor(y) + 1 : Math.ceil(y) - 1;
		
		let tx = w != 0 ? (nx - x) / w : Infinity;
		let ty = h != 0 ? (ny - y) / h : Infinity;
		
		if (Math.abs(tx - ty) < 10e-9) {
			x = nx;
			y = ny;
		} else if (tx > ty) {
			// intersect horizontal
			y = ny;
			x += ty * w;
		} else if (tx < ty) {
			// intersect vertical
			x = nx;
			y += tx * h;
		}
	}
}
