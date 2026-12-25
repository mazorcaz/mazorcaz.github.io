// util.js

function randbyte() {
	return Math.floor(Math.random() * 256) & 255;
}

function randint() {
	return (randbyte() | (randbyte() << 8) | (randbyte() << 16) | (randbyte() << 24)) >>> 0;
}
