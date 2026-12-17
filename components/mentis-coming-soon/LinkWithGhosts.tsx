import { GhostStack } from "./GhostStack";
import { PeekLink } from "./PeekLink";
import styles from "./ghost-stack.module.css";

// The headline link with a ghost stack behind it on each side. The stacks are
// absolutely positioned, so the surrounding spacing is set by the real text.
export function LinkWithGhosts() {
  return (
    <div className={styles.block}>
      <GhostStack mirror />
      <PeekLink />
      <GhostStack />
    </div>
  );
}
