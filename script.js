const sendBtn = document.getElementById('send');
const hugBtn = document.getElementById('hug');
const missBtn = document.getElementById('miss');
const toast = document.getElementById('toast');
const card = document.querySelector('.card');
const hugGif = document.getElementById('hugGif');
const inlineGif = document.getElementById('inlineGif');

sendBtn.addEventListener('click', () => {
	toast.textContent = 'Maaf ya, Lusy Oktavia Sari, Sayangku !!!';
	showToast();
	popHearts(22);
	const message = 'Sayangku, Aku Minta Maaf, Aku janji gak akan ngulangi lagi, aku akan lebih baik. 💗';
	window.open(`https://wa.me/628990411855?text=${encodeURIComponent(message)}`, '_blank');
});

missBtn.addEventListener('click', () => {
	showToast('Kangen!! Peluk virtual dulu 💗');
	popHearts(18);
});

let hugTimer;
hugBtn.addEventListener('touchstart', startHug);
hugBtn.addEventListener('mousedown', startHug);
['touchend', 'mouseup', 'mouseleave'].forEach(evt => hugBtn.addEventListener(evt, cancelHug));

function startHug() {
	cancelHug();
	hugTimer = setTimeout(() => {
		document.body.style.filter = 'saturate(1.1) brightness(1.05)';
		if (inlineGif) inlineGif.classList.add('hidden');
		hugGif.classList.add('show');
		hugGif.classList.add('glow');
		showToast('Pelukan virtual terkirim 💗');
		popHearts(28);
		setTimeout(() => {
			document.body.style.filter = 'none';
			hugGif.classList.remove('glow');
			hugGif.classList.remove('show');
			if (inlineGif) inlineGif.classList.remove('hidden');
		}, 5000);
	}, 700);
}

function cancelHug() {
	clearTimeout(hugTimer);
}

window.addEventListener('pointermove', (e) => {
	const x = (e.clientX / innerWidth - 0.5) * 6;
	const y = (e.clientY / innerHeight - 0.5) * 6;
	card.style.transform = `rotateX(${y * -1}deg) rotateY(${x}deg)`;
});
window.addEventListener('pointerleave', () => {
	card.style.transform = 'none';
});

function showToast(text) {
	if (text) toast.textContent = text;
	toast.classList.add('show');
	setTimeout(() => toast.classList.remove('show'), 2400);
}

// Heart particles
const canvas = document.getElementById('hearts');
const ctx = canvas.getContext('2d');
const hearts = [];
let w = canvas.width = innerWidth;
let h = canvas.height = innerHeight;

window.addEventListener('resize', () => {
	w = canvas.width = innerWidth;
	h = canvas.height = innerHeight;
});

function popHearts(count) {
	for (let i = 0; i < count; i++) {
		hearts.push({
			x: Math.random() * w,
			y: h + 20,
			size: 10 + Math.random() * 10,
			speedY: 1.5 + Math.random() * 2.2,
			drift: (Math.random() - 0.5) * 1.4,
			alpha: 1,
			hue: 320 + Math.random() * 40,
		});
	}
}

function drawHeart(x, y, size, color) {
	ctx.save();
	ctx.translate(x, y);
	ctx.beginPath();
	const s = size / 15;
	ctx.moveTo(0, -6 * s);
	ctx.bezierCurveTo(6 * s, -12 * s, 14 * s, -6 * s, 0, 10 * s);
	ctx.bezierCurveTo(-14 * s, -6 * s, -6 * s, -12 * s, 0, -6 * s);
	ctx.fillStyle = color;
	ctx.fill();
	ctx.restore();
}

function loop() {
	ctx.clearRect(0, 0, w, h);
	hearts.forEach((heart, idx) => {
		heart.y -= heart.speedY;
		heart.x += heart.drift;
		heart.alpha -= 0.008;
		drawHeart(heart.x, heart.y, heart.size, `hsla(${heart.hue}, 80%, 72%, ${heart.alpha})`);
		if (heart.alpha <= 0) hearts.splice(idx, 1);
	});
	requestAnimationFrame(loop);
}

popHearts(14);
loop();
