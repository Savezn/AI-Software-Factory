# Design System: Cute To-Do List App

## 🎨 Color Palette
- **Primary (Backgrounds)**: `#FFF0F5` (Lavender Blush)
- **Secondary (Cards/Containers)**: `#FFFFFF` (White with soft drop shadows)
- **Accent (Buttons/Highlights)**: `#FFB6C1` (Light Pink)
- **Text (Primary)**: `#4A4A4A` (Soft Dark Gray for readability)
- **Text (Secondary/Muted)**: `#A9A9A9` (Dark Gray)

### Priority Colors
- **High**: `#FFD1DC` (Pastel Red/Pink)
- **Medium**: `#FDFD96` (Pastel Yellow)
- **Low**: `#CFCFC4` (Pastel Green/Mint)

## 🔤 Typography
- **Primary Font**: `Nunito` or `Quicksand` (Google Fonts)
  - Selected for their rounded, friendly, and highly legible characteristics.
- **Headings**: 700 (Bold), Letter Spacing: -0.5px
- **Body**: 500 (Medium), Line Height: 1.6

## 📦 Components
1. **Task Card**:
   - Border Radius: `16px`
   - Shadow: `0 4px 14px rgba(0, 0, 0, 0.05)`
   - Hover Effect: Slight lift (`translateY(-2px)`) and shadow expansion.
2. **Tags/Pills**:
   - Border Radius: `9999px` (Fully rounded)
   - Padding: `4px 12px`
3. **Checkbox**:
   - Custom rounded SVG checkbox.
   - Transition: `0.2s ease-in-out` on fill color.

## ✨ Micro-Animations & Mascot
- **Mascot**: A small, round, fluffy blob/shiba character located in the bottom right of the window.
- **Task Completion Animation**: 
  - Confetti burst effect around the specific task.
  - Mascot jumps and displays a speech bubble: "Great job!" or "You did it!"
  - Task item smoothly slides out or fades into the completed section.
