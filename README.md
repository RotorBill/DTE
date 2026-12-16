# Digital Training Environment (DTE)

**P11 Rev. 0.2 — MyBrand independent web prototype**

DTE is a development demonstration of a digital platform for delivering and managing competency-based training and assessment (CBTA) for aircraft maintenance personnel. Its first example program develops maintenance instructors. All organizations, people, training records, and content in this package are fictional and original to this demonstration.

## Start

1. Extract the ZIP. Keep the contents of the DTE-P11_Rev0.2 folder together.
2. Open index.html in a browser. No folder picker or password is required.
3. If your browser blocks local-file scripts or local storage, run a local static server in the extracted folder:

   Windows (Python installed): py -m http.server 8000

   macOS/Linux: python3 -m http.server 8000

   Then open http://localhost:8000/.

The application starts in Master user mode for the first fictional organization. Use the top workspace and organization selectors. Select a fictional identity when the role requires it.

## Suggested demonstration sequence

- **Prospective candidate:** request a fictional account with a synthetic experience profile.
- **Master user:** review the account request, approve and enroll in the appropriate program; assign a mentor.
- **Instructor / Mentor:** select the enrolled candidate; consult (simulated), prepare the individual development plan and assign an assessor. One organization requires independent assessor assignment; the other permits a qualified combined mentor-assessor role.
- **Candidate:** select the same candidate identity, review and acknowledge the plan; complete three integrated learning units and submit guided practice.
- **Instructor / Mentor:** review the submitted practice, record readiness or further development.
- **Candidate:** submit the independent instructional task.
- **Assessor:** select the assigned identity and candidate, rate each criterion, record evidence and feedback.
- **Master user:** review a successful assessment and make a fictional qualification decision. No real authorization or certification is granted.
- **Developer:** review organization program definitions and export the fictional program JSON.

Two seed candidates are available to shorten the test. The first has an active plan; the second requires a plan. Select the appropriate candidate identity. Reset demo data from the sidebar when you need a clean test. Reset affects both fictional organizations in this browser and requires confirmation.

## MyBrand design system

The independent DTE uses the original MyBrand low-glare design system: charcoal surfaces, crimson primary actions, cedar progress rules, olive status badges, off-white text, 4 px corners and monospace identifiers. The platform name remains DTE. No third-party logos, reference imagery or original organization records are included.

On desktop, the 260 px curriculum/workspace navigation rail, central training content and 340 px context or evaluation panel appear together where relevant. On smaller screens, navigation moves above the workspace and the context panel stacks below the content. Controls use 48 px minimum touch targets. Print output uses white paper, dark ink and crimson section rules.

The storage pill reports LOCAL STORAGE READY or TEMPORARY SESSION, followed by NO SYNC: this is a browser-local prototype, not a shared synchronization service. Muted text and cedar category labels use lighter, contrast-tested tints. See BRAND-SYSTEM.md for the design contract.

## Architecture

| Directory | Purpose |
|---|---|
| core/ | Generic workflow model, data persistence adapter, UI renderer |
| content/ | Two fictional organization profiles, program definitions, units, objectives, instructor guidance and assessor criteria |
| styles/ | MyBrand design tokens, responsive interface and print styles |
| validation/ | Developer checks and validation record |
| index.html | Static entry point |

The generic model reads organization profiles, program structure, units, form fields, criteria and assessor-assignment policies from the content package. Adding substantially different program structures and real content-authoring, versioned publication and competency mapping are future work.

## Important limits

- All role selectors are demonstration contexts, not real authentication or access control. All public static assets can be inspected. Do not put anything restricted in this package or a public repository.
- Browser-local records are temporary development data. They may persist in local storage for the same browser/profile/origin/path. They are not shared between users or devices, and they can be lost or altered. A change in URL can create another local data store. No server receives form entries.
- Do not use real names, personal information, actual aircraft maintenance procedures or restricted training material. No real passwords are requested.
- No operational training, competency certification or aircraft authorization is established. The demonstrated decision rules are fictional.
- Separate roles, record persistence and scope checks simulate the future workflow; a server-side identity, organization boundary, database, audit controls and concurrency checks are required before real usage.
- This is a presentation-layer revision of P11 Rev. 0.1, not a migration of another training package. The data model, original fictional course content and storage-key namespace are unchanged. Existing records remain at the same browser origin and path when local storage is available. A different extraction folder or deployment URL can use a separate store.

See DEPLOYMENT.md and ACCEPTANCE-TESTS.txt.

Developer checks (Node 18+ and Python 3, no package installation):

    node --test validation/model.test.cjs
    node validation/ui-smoke.cjs
    python validation/static-check.py
    python validation/brand-check.py
