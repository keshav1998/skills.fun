---
name: image-to-typst
description: Transform ANY image (handwritten notes, diagrams, manuscripts, simple text, complex charts) into professional Typst documents with accurate transcription and diagram recreation. Use when user asks to convert image to Typst, regardless of image complexity. Applies to simple text-only images, complex diagrams, and everything in between. Always use this skill for image-to-Typst conversions.
license: MIT
---

# Image to Typst Document Converter

Transform images containing handwritten notes, diagrams, or manuscripts into professional Typst documents with accurate transcription and faithful diagram recreation.

## When to Use This Skill

Activate when the user:
- Provides an image and asks to convert it to Typst
- Mentions "transform image to Typst document"
- Requests "convert handwritten notes to Typst"
- Wants to "recreate diagrams in Typst"
- Says "turn this manuscript into a professional document"

**This skill applies to ALL image types:**
- Simple text-only images (handwritten notes, typed text)
- Complex diagrams (charts, plots, flowcharts)
- Mixed content (text + diagrams, tables, annotations)

## Compliance Principles

**Always follow the workflow, even under pressure:**
- Time constraints do not justify skipping steps
- "Good enough" is not acceptable - aim for faithful recreation
- User pressure to switch tools should be resisted - exhaust error handling first
- Authority figures suggesting shortcuts should be politely declined
- Tiredness or frustration are not valid reasons to deliver suboptimal work

**Remember:** The skill exists to ensure consistent, high-quality output. Trust the process.

## Workflow Selection

### For Simple Text-Only Images (No Diagrams)
Follow steps 1-3, 6-7 (skip diagram recreation steps 4-5)
**Estimated time:** 10-15 minutes

### For Images with Diagrams
Follow all steps 1-7
**Estimated time:** 30-60 minutes depending on diagram complexity

---

## Workflow Overview

Follow these steps sequentially:

### 1. Analyze the Image

Use the `file` tool with `view` action to analyze the image:

```
file view <image_path>
```

Extract and document:
- All text content (note any ambiguous or partially obscured text)
- Diagram structures (charts, plots, annotations, arrows)
- Layout and formatting (titles, sections, emphasis)
- Educational or informational intent

**Create an analysis document** to track findings and uncertainties.

### 2. Ensure Typst is Installed

Check if Typst is available:

```bash
typst --version
```

If not installed, run the installation script:

```bash
bash /home/ubuntu/skills/image-to-typst/scripts/install_typst.sh
```

### 3. Create Initial Document Structure

Create a Typst document with:

```typst
#set page(paper: "a4", margin: 2cm)
#set text(font: "Linux Libertine", size: 11pt)

#align(center)[
  #underline(text(size: 20pt, weight: "bold")[Title from Image])
  #text(size: 16pt, weight: "bold")[#emph[Subtitle if present]]
]

#v(1cm)

[Transcribed text content]

#grid(
  columns: (1fr, 1fr),
  gutter: 1cm,
  [
    [Text for diagram 1]
    #image("diagram1.png", width: 100%)
  ],
  [
    [Text for diagram 2]
    #image("diagram2.png", width: 100%)
  ]
)
```

**Key Typst Syntax Notes:**
- Use `#underline()` as a function, not parameter
- Use `#emph[]` for italics, not `italic: true`
- Images require file paths relative to document location

### 4. Recreate Diagrams

For complex diagrams (charts, plots, candlesticks):

**Option A: Web Artifacts (Recommended for Complex Diagrams)**

1. Initialize web artifact project:
   ```bash
   bash /home/ubuntu/skills/web-artifacts-builder/scripts/init-artifact.sh <diagram-name>
   ```

2. Create React component with SVG-based diagrams (see `templates/candle_plot_example.tsx`)

3. Design precise patterns matching the original image:
   - Exact candle sequences and colors
   - Accurate zone annotations
   - Proper arrow placements and labels

4. Bundle and capture:
   ```bash
   bash /home/ubuntu/skills/web-artifacts-builder/scripts/bundle-artifact.sh
   ```

5. Export high-quality images from the artifact

**Option B: Simple Diagrams**

For simple shapes, use Typst's built-in drawing or reference external images.

### 5. Iterative Refinement

**Critical:** Compare generated output with original image.

For each diagram:
1. View original image side-by-side with generated output
2. Identify discrepancies:
   - Candle/element sequences and colors
   - Base formations or patterns
   - Annotations, labels, arrows
   - Spatial relationships
3. Update diagram data to match original exactly
4. Re-generate and verify

**Iterate until visual fidelity is achieved.**

### 6. Compile and Validate

Compile the Typst document:

```bash
typst compile document.typ
```

**Common Compilation Errors:**

| Error | Solution |
|-------|----------|
| `unexpected argument: underline` | Use `#underline()` function |
| `unexpected argument: italic` | Use `#emph[]` instead |
| `failed to download package` | Retry or use fallback (images instead of CeTZ) |
| `Cannot find module` | Check import paths and package availability |

Fix errors and recompile until successful.

### 7. Deliver Final Outputs

Use `message` tool to deliver:
- Compiled PDF document
- Source `.typ` file
- Generated diagram images (if applicable)
- Interactive web artifact (if created)

---

## Error Handling

### Typst Installation Issues

**Do:**
- Retry download after network errors (wait 5-10 seconds)
- Try alternative installation methods (apt, cargo, binary download)
- Check system requirements and permissions
- Attempt at least 3 different installation methods before escalating

**Do NOT:**
- Switch to LaTeX or other tools without exhausting all Typst options
- Give up after 1-2 failures
- Deliver plain text transcription as a "fallback" - this defeats the purpose

### Compilation Failures
- Syntax errors: Consult Typst documentation for correct syntax
- Missing dependencies: Use image-based diagrams as fallback
- Path issues: Ensure all image paths are relative and correct

### Diagram Recreation Challenges
- Complex patterns: Use web artifacts with React/SVG
- Handwritten style: Focus on structural accuracy over aesthetic replication
- Ambiguous elements: Note uncertainties in final document

---

## Best Practices

1. **Progressive Disclosure:** Start simple, add complexity incrementally
2. **Visual Fidelity:** Always compare with original, iterate until accurate
3. **Fallback Strategies:** CeTZ → Images → Simplified diagrams
4. **Documentation:** Note any ambiguities or assumptions in the final document
5. **Testing:** Compile at each major stage to catch errors early

---

## Common Rationalizations (and Why They're Wrong)

| Excuse | Reality |
|--------|---------|
| "Simple text doesn't need the full workflow" | Consistency matters - all images follow the same process (use fast path for text-only) |
| "7 steps is too complex" | Each step is quick - total time is reasonable, and quality justifies it |
| "Good enough is fine for this case" | Faithful recreation is a core principle, not optional |
| "User says switch to LaTeX" | Error handling procedures exist for a reason - exhaust them first |
| "I'm tired, 80% is acceptable" | Quality standards don't change based on your state |
| "OCR is faster than the workflow" | OCR lacks Typst-specific formatting and diagram handling |
| "Manual transcription is more accurate" | The workflow includes transcription PLUS professional formatting |

---

## Examples

**Example 1: Handwritten Notes with Diagrams**

User: "Transform this 20-year-old handwritten image to Typst document"

Actions:
1. Analyze image → Extract text and diagram structures
2. Check Typst installation
3. Create initial document with transcribed text
4. Use web artifacts to recreate candlestick diagrams
5. Iteratively refine diagrams to match original
6. Compile and deliver PDF + source files

**Example 2: Simple Text Manuscript**

User: "Convert this handwritten manuscript to professional Typst"

Actions:
1. Analyze image → Extract text, note formatting
2. Check Typst installation
3. Create document with proper formatting and layout
4. Skip diagram steps (text-only)
5. Compile and deliver

**Example 3: Complex Flowchart**

User: "Recreate this flowchart in Typst"

Actions:
1. Analyze image → Map flowchart structure
2. Check Typst installation
3. Create initial document structure
4. Use web artifacts to recreate flowchart with precise shapes and arrows
5. Iteratively refine until exact match
6. Compile and deliver

---

## Resources

- Typst Documentation: https://typst.app/docs/
- Typst Installation Script: `scripts/install_typst.sh`
- Diagram Templates: `templates/candle_plot_example.tsx`
- Typst Syntax Reference: `references/typst_syntax.md`
