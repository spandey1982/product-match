import styles from "./ghost-stack.module.css";

// A blurred, translucent kinetic stack of "Coming soon". Rendered under the
// link and, with `mirror`, above it, so the link reads as "coming soon"
// without shouting it. Decorative only: hidden from assistive tech.
const ROWS = ["row1", "row2", "row3", "row4"] as const;
const REPEATS = 8;

export function GhostStack({ mirror = false }: { mirror?: boolean }) {
  const half = Array.from({ length: REPEATS }, (_, i) => <span key={i}>Coming soon</span>);
  return (
    <div className={`${styles.stack} ${mirror ? styles.above : styles.below}`} aria-hidden="true">
      {ROWS.map((r) => (
        <div key={r} className={`${styles.row} ${styles[r]}`}>
          <span className={styles.half}>{half}</span>
          <span className={styles.half}>{half}</span>
        </div>
      ))}
    </div>
  );
}
