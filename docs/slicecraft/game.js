// game.js

function makeChunk(x, z) {
	let o = {};
	o.x = x;
	o.z = z;
	o.d = new Uint8Array(16 * 16 * 128);
	o.getblock = function(x, y, z) {
		return o.d[x + y * 16 + z * 16 * 128];
	}
	o.setblock = function(x, y, z, v) {
		o.d[x + y * 16 + z * 16 * 128] = v;
	}
	return o;
}

function makeWorld() {
	let o = {};
	o.chunks = {};
	o.getchunk = function(x, z) {
		return o.chunks[x + ',' + z];
	}
	o.setchunk = function(x, z, chunk) {
		o.chunks[x + ',' + z] = chunk;
	}
	o.getblock = function(x, y, z) {
		let chunkx = Math.floor(x / 16);
		let chunkz = Math.floor(z / 16);
		let chunk = o.getchunk(chunkx, chunkz);
		if (chunk) return chunk.getblock(x & 15, y, z & 15);
	}
	o.setblock = function(x, y, z, v) {
		let chunkx = Math.floor(x / 16);
		let chunkz = Math.floor(z / 16);
		let chunk = o.getchunk(chunkx, chunkz);
		if (chunk) o.getchunk(chunkx, chunkz).setblock(x & 15, y, z & 15, v);
	}
	o.render = function(player) {
		let blockw = 32;
		let blockh = blockw * canvas.h / canvas.w;
		
		let ystart = player.y - blockh / 2;
		let yend = player.y + blockh / 2;
		
		let xstart = player.x - Math.cos(player.ang) * blockw / 2;
		let xend = player.x + Math.cos(player.ang) * blockw / 2;
		
		let zstart = player.z - Math.sin(player.ang) * blockw / 2;
		let zend = player.z + Math.sin(player.ang) * blockw / 2;
		
		let xw = xend - xstart;
		let zw = zend - zstart;
		let x = xstart;
		let z = zstart;
		while ((xw > 0 ? x <= xend : x >= xend) && (zw > 0 ? z <= zend : z >= zend)) {
			
			
			let nx = xw > 0 ? Math.floor(x) + 1 : Math.ceil(x) - 1;
			let nz = zw > 0 ? Math.floor(z) + 1 : Math.ceil(z) - 1;
			
			let tx = xw != 0 ? (nx - x) / xw : Infinity;
			let tz = zw != 0 ? (nz - z) / zw : Infinity;
			
			if (Math.abs(tx - tz) < 10e-9) {
				x = nx;
				z = nz;
			} else if (tx > tz) {
				z = nz;
				x += tz * xw;
			} else if (tx < tz) {
				x = nx;
				z += tx * zw;
			}
		}
		
		canvas.ctx.beginPath();
		canvas.ctx.moveTo(canvas.w / 2 + xstart, canvas.h / 2 + zstart);
		canvas.ctx.lineTo(canvas.w / 2 + xend, canvas.h / 2 + zend);
		canvas.ctx.strokeStyle = 'black';
		canvas.ctx.stroke();
	}
	
	for (let x=0; x<16; x++) {
		for (let z=0; z<16; z++) {
			let chunk = makeChunk(x, z);
			o.setchunk(x, z, chunk);
		}
	}
	
	return o;
}

function makePlayer(x, y, z, name) {
	let o = {};
	o.x = x;
	o.y = y;
	o.z = z;
	o.ang = 0;
	o.name = name;
	return o;
}

window.game = {};
game.world = makeWorld();
game.player = makePlayer(0, 128, 0, 'player' + randint());
