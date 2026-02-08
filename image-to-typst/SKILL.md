---
name: image-to-typst
description: Transform images (handwritten notes, diagrams, manuscripts) into professional Typst documents with accurate transcription and diagram recreation. Use when user asks to convert image to Typst, create Typst from handwriting, transform manuscript to document, or recreate diagrams in Typst format.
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

## Error Handling

### Typst Installation Issues
- Network errors: Retry download after a few seconds
- Permission errors: Ensure `sudo` is used for system-wide installation

### Compilation Failures
- Syntax errors: Consult Typst documentation for correct syntax
- Missing dependencies: Use image-based diagrams as fallback
- Path issues: Ensure all image paths are relative and correct

### Diagram Recreation Challenges
- Complex patterns: Use web artifacts with React/SVG
- Handwritten style: Focus on structural accuracy over aesthetic replication
- Ambiguous elements: Note uncertainties in final document

## Best Practices

1. **Progressive Disclosure:** Start simple, add complexity incrementally
2. **Visual Fidelity:** Always compare with original, iterate until accurate
3. **Fallback Strategies:** CeTZ → Images → Simplified diagrams
4. **Documentation:** Note any ambiguities or assumptions in the final document
5. **Testing:** Compile at each major stage to catch errors early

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
4. Compile and deliver

## Resources

- Typst Documentation: https://typst.app/docs/
- Typst Installation Script: `scripts/install_typst.sh`
- Diagram Templates: `templates/candle_plot_example.tsx`
- Typst Syntax Reference: `references/typst_syntax.md`
