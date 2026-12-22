type ScrollSnapshot = {
  x: number;
  y: number;
  position: string;
  top: string;
  left: string;
  width: string;
  overflow: string;
  paddingRight: string;
};

let lockCount = 0;
let snapshot: ScrollSnapshot | null = null;

/** Keep the document stationary on iOS, including while an overlay animates out. */
export function lockBodyScroll() {
  if (typeof document === "undefined") return () => {};

  if (lockCount === 0) {
    const body = document.body;
    snapshot = {
      x: window.scrollX,
      y: window.scrollY,
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      width: body.style.width,
      overflow: body.style.overflow,
      paddingRight: body.style.paddingRight,
    };

    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    const paddingRight = Number.parseFloat(window.getComputedStyle(body).paddingRight) || 0;
    body.style.position = "fixed";
    body.style.top = `${-snapshot.y}px`;
    body.style.left = `${-snapshot.x}px`;
    body.style.width = "100%";
    body.style.overflow = "hidden";
    if (scrollbarWidth > 0) body.style.paddingRight = `${paddingRight + scrollbarWidth}px`;
  }

  lockCount += 1;
  let released = false;

  return () => {
    if (released) return;
    released = true;
    lockCount -= 1;
    if (lockCount !== 0 || !snapshot) return;

    const body = document.body;
    const previous = snapshot;
    snapshot = null;
    body.style.position = previous.position;
    body.style.top = previous.top;
    body.style.left = previous.left;
    body.style.width = previous.width;
    body.style.overflow = previous.overflow;
    body.style.paddingRight = previous.paddingRight;
    window.scrollTo({ left: previous.x, top: previous.y, behavior: "instant" });
  };
}
