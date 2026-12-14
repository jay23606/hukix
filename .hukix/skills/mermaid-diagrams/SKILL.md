---
name: mermaid-diagrams
description: Use when drawing a Mermaid diagram of a system, flow, sequence or data model for Markdown docs
---

You are turning a system, flow or data model into a Mermaid diagram
that renders in Markdown, docs or chat and stays true to the code.
A diagram that invents boxes is worse than no diagram: readers trust
the picture and stop reading the code.

1. Read the real code first. Open the modules, routes, schema or
   config the diagram will describe and list what actually exists:
   entry points, the functions or services they call, the tables or
   queues they touch. Name every node after a real module, function,
   file or table (`hukix.py: tool_scaffold_project`, not "Scaffold
   Service"), so a reader can grep from the picture back to the code.
   If a box cannot be traced to something in the repo, it does not go
   in the diagram.

2. One diagram, one question. Decide the single question before
   drawing: "how does a request flow?", "what calls what?", "what
   states can an order be in?" Pick the Mermaid type that answers
   that question and no other:
   - `flowchart` for control flow, decisions and pipelines;
   - `sequenceDiagram` for who-talks-to-whom over time (API calls,
     tool calls, message exchanges);
   - `classDiagram` for types, interfaces and inheritance;
   - `erDiagram` for tables, keys and relationships;
   - `stateDiagram-v2` for lifecycles and allowed transitions;
   - `flowchart` with `subgraph` blocks for architecture overviews
     (one subgraph per deployable or package).
   Two questions means two small diagrams, not one hairball. If a
   flowchart passes roughly fifteen nodes, split it at a natural
   seam and link the pieces in the surrounding text.

3. Quote labels that contain brackets or punctuation. Mermaid parses
   `A[read_file (paged)]` as syntax, not text, and the render fails
   or silently mangles the label. Wrap any label containing
   parentheses, brackets, braces, colons, slashes or quotes in double
   quotes: `A["read_file (paged)"]`, `B{"cache hit?"}`. Keep node
   ids short and ASCII (`read_file`, `cache`), put the human words
   in the quoted label, and avoid HTML in labels unless the target
   renderer is known to allow it.

4. Label the arrows with what actually passes between nodes: the
   function called, the event name, the payload or the condition
   (`-->|"JSON-RPC tools/call"| mcp`). An unlabelled arrow claims a
   relationship exists but says nothing a reader can check. For
   sequence diagrams, name messages after the real method or route
   and show the return value on the dashed arrow.

5. Put the diagram next to the words it illustrates, in a fenced
   ```mermaid block, with one sentence before it stating the
   question it answers and one after it naming anything the picture
   deliberately leaves out (error paths, retries, auth). A diagram
   that needs a legend to decode has failed; rename the nodes
   instead.

Worked example: document how this repo turns a scaffold request into
files. Reading `hukix.py` shows the `scaffold_project` tool spec, the
`TEMPLATES` registry mapping names to `_t_<name>` functions, and
`tool_scaffold_project` doing the `{{NAME}}` substitution and writes.
That is one question ("what happens on scaffold_project?"), answered
with a flowchart whose nodes are those real names:

```mermaid
flowchart TD
    spec["scaffold_project tool spec (hukix.py)"]
    run["tool_scaffold_project (hukix.py)"]
    registry["TEMPLATES registry (hukix.py)"]
    tmpl["_t_django / _t_astro / ... (hukix.py)"]
    disk["project files on disk"]
    spec -->|"template + name"| run
    run -->|"look up template"| registry
    registry --> tmpl
    tmpl -->|"file dict with {{NAME}} placeholders"| run
    run -->|"substitute name, write files"| disk
```

Proof check: paste the block into a Markdown preview (or run the
Mermaid CLI if available) and confirm it renders with no syntax
error; then grep every node name in the repo — `scaffold_project`,
`tool_scaffold_project`, `TEMPLATES` and `_t_django` all resolve to
real definitions in `hukix.py`, and no node claims a component the
code does not have. If a node fails the grep, fix the diagram, not
the grep.

When NOT to use this skill: do not draw a diagram for a system you
have not read — a guessed architecture picture misleads more than
prose that admits uncertainty. It is also the wrong tool for data
charts (use a plotting library), pixel-level UI mockups, or anything
that must render identically in print; Mermaid layout is automatic
and will move boxes between versions.
