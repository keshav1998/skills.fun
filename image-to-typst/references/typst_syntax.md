# Typst Syntax Reference

Quick reference for common Typst syntax patterns used in image-to-document conversion.

## Document Setup

```typst
#set page(paper: "a4", margin: 2cm)
#set text(font: "Linux Libertine", size: 11pt)
```

## Text Formatting

### Emphasis and Styling

```typst
#emph[Italic text]
#strong[Bold text]
#underline(text(weight: "bold")[Underlined bold text])
```

**Common Mistakes:**
- ❌ `#text(italic: true)[Text]` - NOT supported
- ✅ `#emph[Text]` - Correct way

### Headings

```typst
= Level 1 Heading
== Level 2 Heading
=== Level 3 Heading
```

### Text Sizes

```typst
#text(size: 20pt)[Large text]
#text(size: 16pt, weight: "bold")[Bold heading]
```

## Layout

### Alignment

```typst
#align(center)[Centered content]
#align(left)[Left-aligned content]
#align(right)[Right-aligned content]
```

### Spacing

```typst
#v(1cm)  // Vertical space
#h(2cm)  // Horizontal space
```

### Grid Layouts

```typst
#grid(
  columns: (1fr, 1fr),  // Two equal columns
  gutter: 1cm,          // Space between columns
  [Column 1 content],
  [Column 2 content]
)

#grid(
  columns: (2fr, 1fr),  // 2:1 ratio
  gutter: 2em,
  [Wider column],
  [Narrower column]
)
```

## Images

```typst
#image("path/to/image.png")
#image("diagram.png", width: 100%)
#image("photo.jpg", height: 5cm)
```

**Important:** Image paths are relative to the `.typ` file location.

## Lists

### Numbered Lists

```typst
+ First item
+ Second item
  + Nested item
+ Third item
```

### Bulleted Lists

```typst
- First item
- Second item
  - Nested item
- Third item
```

## Tables

```typst
#table(
  columns: (auto, auto, auto),
  [Header 1], [Header 2], [Header 3],
  [Row 1 Col 1], [Row 1 Col 2], [Row 1 Col 3],
  [Row 2 Col 1], [Row 2 Col 2], [Row 2 Col 3]
)
```

## Colors

```typst
#text(fill: rgb("#800000"))[Maroon text]
#text(fill: gray)[Gray text]
#text(fill: blue)[Blue text]
```

## Common Patterns for Image Conversion

### Title Page

```typst
#align(center)[
  #underline(text(size: 20pt, weight: "bold")[Main Title])
  #v(0.5cm)
  #text(size: 16pt, weight: "bold")[#emph[Subtitle]]
]

#v(1cm)
```

### Two-Column Layout with Images

```typst
#grid(
  columns: (1fr, 1fr),
  gutter: 1cm,
  [
    #emph[Description for left diagram]
    #v(0.5cm)
    #image("left_diagram.png", width: 100%)
  ],
  [
    #emph[Description for right diagram]
    #v(0.5cm)
    #image("right_diagram.png", width: 100%)
  ]
)
```

### Numbered Sections

```typst
== Section Title

+ First point with detailed explanation
+ Second point with more information
+ Third point continuing the list
```

## Troubleshooting

### Error: "unexpected argument: underline"

**Problem:** Using `underline` as a parameter
```typst
#text(underline: true)[Text]  // ❌ Wrong
```

**Solution:** Use as a function
```typst
#underline(text()[Text])  // ✅ Correct
```

### Error: "unexpected argument: italic"

**Problem:** Using `italic` as a parameter
```typst
#text(italic: true)[Text]  // ❌ Wrong
```

**Solution:** Use `#emph[]`
```typst
#emph[Text]  // ✅ Correct
```

### Error: "Cannot find module"

**Problem:** Missing or incorrect import path

**Solution:** Check package name and version
```typst
#import "@preview/cetz:0.2.2": canvas, draw
```

If package download fails, use fallback strategies (e.g., images instead of programmatic diagrams).

## Best Practices

1. **Keep it simple:** Use built-in functions over complex packages when possible
2. **Test incrementally:** Compile after each major addition
3. **Use relative paths:** For images and references
4. **Consistent spacing:** Use `#v()` and `#h()` for predictable layouts
5. **Fallback strategies:** If CeTZ or other packages fail, use images

## Resources

- Official Typst Documentation: https://typst.app/docs/
- Typst Tutorial: https://typst.app/docs/tutorial/
- Typst Reference: https://typst.app/docs/reference/
