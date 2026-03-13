const BACKGROUND = "#101010"
const GREEN = "#50FF50"
const BLUE = "#5050FF"

console.log(game)
game.width = 800
game.height = 800
const ctx = game.getContext("2d")
console.log(ctx)

function clear() {
	ctx.fillStyle = BACKGROUND
	ctx.fillRect(0, 0, game.width, game.height)
}

function point({x, y}) {
	const s = 20;
	ctx.fillStyle = GREEN
	ctx.fillRect(x - s/2, y - s/2, s, s)
}

function line(p1, p2) {
	ctx.lineWidth = 3;
	ctx.strokeStyle = GREEN
	ctx.beginPath();
	ctx.moveTo(p1.x, p1.y);
	ctx.lineTo(p2.x, p2.y);
	ctx.stroke();
}

function face(ps, color=GREEN) {
	ctx.fillStyle = color;
	ctx.beginPath();

	ctx.beginPath();

	ctx.moveTo(ps[0].x, ps[0].y);
	for (let i = 1; i < ps.length; i++) {
		ctx.lineTo(ps[i].x, ps[i].y);
	}
	ctx.closePath(); // Optional, but good practice
	// Fill the path
	ctx.fill();
}

function screen(p) {
	// -1..1 => 0..2 => 0..1 => 0..w
	return {
		x: (p.x + 1)/2*game.width,
		y: (1 - (p.y + 1)/2)*game.height,
	}
}

function project({x, y, z}) {
	return {
		x: x/z,
		y: y/z,
	}
}

function translate_z({x, y, z}, dz) {
	return {x, y, z: z + dz};
}

function rotate_xz({x, y, z}, angle) {
	const c = Math.cos(angle);
	const s = Math.sin(angle);
	return {
		x: x*c-z*s,
		y,
		z: x*s+z*c,
	};
}

const FPS = 60;
let dz = 1;
let angle = 0;

function p2scr(p, angle=0, dz=1) {
	// return screen(project(translate_z(p, dz)));
	return screen(project(translate_z(rotate_xz(p, angle), dz)));
}

function render() {
	const dt = 1/FPS;
	// dz += 1*dt;
	angle += Math.PI*dt;
	clear();

	for (const f of fs) {

		if (f.length == 4) {
			face(f.map(idx => p2scr(vs[idx], angle, dz)), BLUE);
		} else if (f.length == 2) {
			// TODO
		}

		for (let i = 0; i < f.length; ++i) {
			const a = vs[f[i]];
			const b = vs[f[(i+1)%f.length]];

			line(p2scr(a, angle, dz), p2scr(b, angle, dz));
		}
	}
}

(function frame() {
	render();
	setTimeout(frame, 1000/FPS);
})();
