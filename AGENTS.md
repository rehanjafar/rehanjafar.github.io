# Repository guidance

GitHub Pages serves main directly. Preview affected routes at desktop and mobile sizes and check their navigation and assets. This repo has no automated site suite; source inspection is not a browser test. Treat changes to main as a live-site deployment.
Define an observable completion criterion before a behavior change. Use a small regression test or a real interaction when it provides meaningful evidence. Report checks actually run and any blockers; do not weaken checks to obtain a pass.

Keep persistent instructions limited to project facts, constraints and commands that are not reliably discoverable. Put enforceable requirements in tests or CI, and read detailed documentation only when relevant.
