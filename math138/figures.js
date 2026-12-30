/* Mount exactly the original audited MATH 138 figures, with independent state per host. */
(() => {
  "use strict";
  window.StudyLabMount = (host,key) => {
    if (!(host instanceof Element)||typeof window.mountLab !== "function") throw new Error("MATH 138 laboratory is unavailable");
    if (!window.LAB_LIST.some(l => l.key === key)) throw new Error("Unknown MATH 138 laboratory: "+key);
    // Existing lab plots use these class names. Styling is supplied by the unified workspace.
    window.mountLab(host,key);
  };
})();
