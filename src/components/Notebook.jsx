/* eslint-disable react/prop-types */
import { useCallback, useEffect, useRef, useState } from "react";
import { CONTENTS_PAGE, pageOf, pages } from "./pages";

const LAST_PAGE = pages.length - 1;
const TURN_TIMEOUT_MS = 1100;
const SWIPE_PX = 50;

// Addresses from the old site still open the matching page.
const OLD_PATHS = {
  "/projects": CONTENTS_PAGE,
  "/mini": pageOf("later") - 1,
  "/about": pageOf("me"),
  "/skill": pageOf("me"),
  "/contact": LAST_PAGE,
};

const clamp = (number) => Math.min(LAST_PAGE, Math.max(1, number));

const pageFromAddress = () => {
  const match = /^#page-(\d+)$/.exec(window.location.hash);
  if (match) return clamp(Number(match[1]));
  return OLD_PATHS[window.location.pathname.replace(/\/$/, "")] ?? 1;
};

const useMediaQuery = (query) => {
  const [matches, setMatches] = useState(
    () => window.matchMedia(query).matches,
  );
  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setMatches(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [query]);
  return matches;
};

const Page = ({ number, side, goTo, back = false }) => (
  <article
    className={`page ${side}${number ? "" : " inside-cover"}${back ? " back" : ""}`}
    data-page={number}
    tabIndex={-1}
    aria-label={number ? `Page ${number}` : "Inside cover"}
  >
    {number ? (
      <div className="lines">
        {pages[number](goTo)}
        <div className="page-number">{number}</div>
      </div>
    ) : (
      pages[0](goTo)
    )}
  </article>
);

const Notebook = () => {
  const single = useMediaQuery("(max-width: 999px)");
  const calm = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [current, setCurrent] = useState(pageFromAddress);
  const [turningFrom, setTurningFrom] = useState(null);
  const spread = useRef(null);
  const touchStart = useRef(null);
  const focusAfterTurn = useRef(false);

  // The page that identifies what is open: the page itself when one page
  // shows, or the left-hand (even) page when two do.
  const openingOf = useCallback(
    (number) => (single ? Math.max(1, number) : number - (number % 2)),
    [single],
  );
  const opening = openingOf(current);
  const lastVisible = single ? opening : opening + 1;
  const turning = turningFrom !== null;

  const show = useCallback(
    (number) => {
      setCurrent(number);
      if (openingOf(number) === openingOf(current)) return;
      focusAfterTurn.current = true;
      window.scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });
      setTurningFrom(calm || turning ? null : openingOf(current));
    },
    [calm, current, openingOf, turning],
  );

  const goTo = useCallback(
    (number) => {
      const target = clamp(number);
      if (turning || target === current) return;
      window.history.pushState(null, "", `#page-${target}`);
      show(target);
    },
    [current, show, turning],
  );

  const step = useCallback(
    (direction) => {
      const target = opening + direction * (single ? 1 : 2);
      if (target > LAST_PAGE || target < (single ? 1 : 0)) return;
      goTo(target);
    },
    [goTo, opening, single],
  );

  // Browser back and forward buttons, and edited addresses.
  useEffect(() => {
    const onPopState = () => show(pageFromAddress());
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [show]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [step]);

  // Finish the turn even if the browser never reports the animation's end.
  useEffect(() => {
    if (!turning) return undefined;
    const timer = setTimeout(() => setTurningFrom(null), TURN_TIMEOUT_MS);
    return () => clearTimeout(timer);
  }, [turning, turningFrom]);

  // A turn started in one layout makes no sense in the other.
  useEffect(() => setTurningFrom(null), [single]);

  useEffect(() => {
    if (turning || !focusAfterTurn.current) return;
    focusAfterTurn.current = false;
    spread.current
      ?.querySelector(`[data-page="${current}"]`)
      ?.focus({ preventScroll: true });
  }, [current, turning]);

  const onTouchStart = ({ touches }) => {
    touchStart.current =
      touches.length === 1
        ? { x: touches[0].clientX, y: touches[0].clientY }
        : null;
  };
  const onTouchEnd = ({ changedTouches }) => {
    if (!touchStart.current) return;
    const x = changedTouches[0].clientX - touchStart.current.x;
    const y = changedTouches[0].clientY - touchStart.current.y;
    touchStart.current = null;
    if (Math.abs(x) > SWIPE_PX && Math.abs(x) > Math.abs(y) * 1.5) {
      step(x < 0 ? 1 : -1);
    }
  };

  const forward = turning && opening > turningFrom;
  const lower = turning ? Math.min(opening, turningFrom) : opening;
  const upper = turning ? Math.max(opening, turningFrom) : opening;
  const leafClass = `leaf ${forward ? "forward" : "backward"}`;
  const finishTurn = () => setTurningFrom(null);

  const corner = !turning && lastVisible < LAST_PAGE && (
    <button
      type="button"
      className="corner"
      aria-label="Turn the page"
      onClick={() => step(1)}
    />
  );

  return (
    <main className={single ? "desk single" : "desk"}>
      <div className="book">
        <i className="brass" />
        <i className="brass" />
        <i className="brass" />
        <i className="brass" />
        <div
          className="spread"
          ref={spread}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          {single ? (
            <>
              <div className="slot">
                <Page number={upper} side="right" goTo={goTo} />
                {corner}
              </div>
              {turning && (
                <div
                  key={`${turningFrom}-${opening}`}
                  className={leafClass}
                  onAnimationEnd={finishTurn}
                >
                  <Page number={lower} side="right" goTo={goTo} />
                </div>
              )}
            </>
          ) : (
            <>
              <div className="slot">
                <Page number={lower} side="left" goTo={goTo} />
              </div>
              <div className="slot">
                <Page number={upper + 1} side="right" goTo={goTo} />
                {corner}
              </div>
              {turning && (
                <div
                  key={`${turningFrom}-${opening}`}
                  className={leafClass}
                  onAnimationEnd={finishTurn}
                >
                  <Page
                    number={lower + 1}
                    side="right"
                    goTo={goTo}
                    back={!forward}
                  />
                  <Page
                    number={upper}
                    side="left"
                    goTo={goTo}
                    back={forward}
                  />
                </div>
              )}
            </>
          )}
        </div>
      </div>
      <nav className="controls" aria-label="Notebook pages">
        <button
          type="button"
          disabled={opening <= (single ? 1 : 0)}
          onClick={() => step(-1)}
        >
          Back
        </button>
        <button type="button" onClick={() => goTo(CONTENTS_PAGE)}>
          Contents
        </button>
        <button
          type="button"
          disabled={lastVisible >= LAST_PAGE}
          onClick={() => step(1)}
        >
          Next page
        </button>
      </nav>
    </main>
  );
};

export default Notebook;
