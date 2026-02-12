// simple carousel fallback (currently static but ready for future bikes)
const track = document.querySelector('.fleet__grid');
if (track) {
  track.querySelectorAll('.bike-card').forEach((card, idx) => {
    card.style.animationDelay = `${idx * 0.05}s`;
  });
}
