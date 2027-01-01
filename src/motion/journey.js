/* Scroll position -> the last four scenes: career line, repo grid, certificate
   thread and closing point. Like the other controllers it only reads layout,
   so everything reverses exactly. */
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const smooth = (a, b, v) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const lerp = (a, b, t) => a + (b - a) * t;
const arriving = (el, H, lead = 1) => clamp01(lead - el.getBoundingClientRect().top / (H * 0.85));

export const LINE_STOPS = 7;

export class Journey {
  constructor({ pinned }) {
    const $ = (q) => document.querySelector(q);
    this.pinned = pinned;
    this.career = $(".career-body");
    this.stations = [...document.querySelectorAll(".job-node")];
    this.jobs = [...document.querySelectorAll(".job")];
    this.repos = $("#projects");
    this.gallery = $(".certs-gallery");
    this.stage = $(".certs-stage");
    this.view = $(".certs-view");
    this.track = $(".certs-track");
    this.contact = $("#contact");
    this.dot = $(".contact-dot");
    this.state = {
      line: 0, grid: 0, hang: 0, point: 0, scroll: 0,
      stops: Array.from({ length: LINE_STOPS }, () => [0, 0]),
      tip: 0, width: pinned ? 24 : 7,
      rope: [0, 0, 1, 0], slide: 0,
      dot: [0, 0, 1],
    };
    this.measure = this.measure.bind(this);
    this.onFocus = this.onFocus.bind(this);
    this.observer = new ResizeObserver(this.measure);
    this.observer.observe(this.track);
    this.observer.observe(this.view);
    this.observer.observe(this.stage);
    this.gallery.addEventListener("focusin", this.onFocus);
    this.measure();
  }

  /* The gallery is exactly as tall as the certificates are wide. */
  measure() {
    if (!this.pinned) return;
    this.travel = Math.max(0, this.track.scrollWidth - this.view.clientWidth);
    this.gallery.style.height = `${this.stage.offsetHeight + this.travel}px`;
  }

  /* Tabbing to an off-screen certificate scrolls it into view. */
  onFocus(e) {
    if (!this.pinned || !e.target.matches(":focus-visible")) return;
    const card = e.target.closest(".cert, .certs-more");
    if (!card) return;
    const left = card.offsetLeft - (this.view.clientWidth - card.offsetWidth) / 2;
    const top = this.gallery.getBoundingClientRect().top + window.scrollY;
    window.scrollTo(0, top + Math.min(this.travel, Math.max(0, left)));
  }

  slideGallery() {
    if (!this.pinned) return this.view.scrollLeft;
    const x = Math.min(this.travel, Math.max(0, -this.gallery.getBoundingClientRect().top));
    this.track.style.transform = `translate3d(${-x}px, 0, 0)`;
    return x;
  }

  read(H, origin) {
    const s = this.state;
    s.scroll = window.scrollY;
    s.line = arriving(this.career, H, 1.3);
    s.grid = arriving(this.repos, H, 1);
    s.hang = arriving(this.gallery, H, 1.1);
    s.point = arriving(this.contact, H, 1);

    if (s.line > 0 && s.grid < 1) {
      const body = this.career.getBoundingClientRect();
      const points = this.stations.map((el) => {
        const r = el.getBoundingClientRect();
        return [r.left + r.width / 2 - origin.left, r.top + r.height / 2 - origin.top];
      });
      const last = points[points.length - 1];
      s.tip = Math.min(H * 0.6, last[1]);
      const all = [[points[0][0], body.top - origin.top], ...points, [last[0], last[1] + 1]];
      all.forEach((p, i) => (s.stops[i] = p));
      this.jobs.forEach((job, i) => job.classList.toggle("lit", points[i][1] <= s.tip + 1));
    }

    if (s.hang > 0 || this.pinned) s.slide = this.slideGallery();
    if (s.hang > 0 && s.point < 1) {
      const [a, b] = this.track.children;
      const ra = a.getBoundingClientRect();
      const pitch = b.getBoundingClientRect().left - ra.left;
      const view = this.view.getBoundingClientRect();
      s.rope[0] = view.top - origin.top + parseFloat(getComputedStyle(this.track).paddingTop) - 12;
      s.rope[1] = ra.left - origin.left + ra.width / 2;
      s.rope[2] = pitch;
      s.rope[3] = pitch * 0.045;
    }

    if (s.point > 0) {
      const r = this.dot.getBoundingClientRect();
      const settle = smooth(0.55, 1, s.point) * smooth(H * 0.62, H * 0.3, r.top);
      s.dot[0] = r.left + r.width / 2 - origin.left;
      s.dot[1] = r.top + r.height / 2 - origin.top;
      s.dot[2] = lerp(H * 0.17, r.width / 2, settle);
    }
    return s;
  }

  dispose() {
    this.observer.disconnect();
    this.gallery.removeEventListener("focusin", this.onFocus);
    this.gallery.style.height = "";
    this.track.style.transform = "";
    this.jobs.forEach((job) => job.classList.remove("lit"));
  }
}
