/**
 * Nilai teredam untuk gerak yang mengikuti gulir. Tiap pengikut mengejar targetnya
 * di satu loop requestAnimationFrame bersama; loop berhenti begitu semuanya diam,
 * jadi halaman yang tidak digulir tidak menghabiskan frame.
 */
type Follower = { target: () => number; apply: (value: number) => void; value: number; rate: number };

const followers = new Set<Follower>();
let raf = 0;
let last = 0;
let bound = false;

function frame(now: number) {
  raf = 0;
  const dt = Math.min(64, Math.max(1, now - last));
  last = now;
  let moving = false;
  followers.forEach((f) => {
    const target = f.target();
    f.value += (target - f.value) * (1 - Math.exp(-dt / f.rate));
    if (Math.abs(target - f.value) < 0.0004) f.value = target;
    else moving = true;
    f.apply(f.value);
  });
  if (moving) raf = requestAnimationFrame(frame);
}

/** Bangunkan loop, misalnya setelah tata letak berubah. */
export function wake() {
  if (raf || !followers.size) return;
  last = performance.now();
  raf = requestAnimationFrame(frame);
}

/**
 * Daftarkan satu nilai. `target` dibaca tiap frame selama ada yang bergerak, `apply`
 * menerima nilai yang sudah dihaluskan. `rate` = waktu kejar dalam milidetik.
 * Mengembalikan fungsi untuk berhenti.
 */
export function follow(target: () => number, apply: (value: number) => void, rate = 120) {
  const f: Follower = { target, apply, value: target(), rate };
  f.apply(f.value);
  followers.add(f);
  if (!bound) {
    bound = true;
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
  }
  wake();
  return () => {
    followers.delete(f);
  };
}
