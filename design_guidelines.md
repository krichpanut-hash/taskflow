# Task Manager with Liquid Glass Theme - Design Guidelines

## Design Approach
**Selected Approach**: Reference-Based with modern glass morphism inspiration from iOS interfaces and contemporary productivity apps like Linear and Notion, adapted for the unique liquid glass aesthetic requirement.

**Key Design Principles**:
- Translucent layers with frosted glass effects
- Fluid, organic shapes and soft edges
- Depth through layered transparency
- Minimal color palette with strategic accent usage

## Core Design Elements

### A. Color Palette
**Primary Colors**:
- Background base: 220 15% 8% (dark slate)
- Glass surfaces: 220 20% 15% with 40% opacity
- Primary accent: 200 100% 70% (bright cyan)
- Text primary: 0 0% 95%
- Text secondary: 220 10% 70%

**Gradients**:
- Subtle gradient overlays on glass panels: from 200 50% 30% to 240 50% 25%
- Task completion animations: 200 100% 70% to 280 100% 75%

### B. Typography
- **Primary Font**: Inter via Google Fonts
- **Hierarchy**: 
  - Headers: 600 weight, 1.5rem-2rem
  - Body text: 400 weight, 0.875rem-1rem
  - Labels: 500 weight, 0.75rem

### C. Layout System
**Spacing Primitives**: Tailwind units of 2, 4, 6, and 8
- Micro spacing: p-2, m-2
- Component spacing: p-4, gap-4  
- Section spacing: p-6, mb-6
- Major layout: p-8, mt-8

### D. Component Library

**Navigation**:
- Semi-transparent sidebar with backdrop blur
- Floating tab navigation with glass morphism effects
- Rounded corners (rounded-xl to rounded-2xl)

**Task Cards**:
- Translucent containers with subtle borders
- Frosted glass background with backdrop-blur-md
- Soft drop shadows with colored glows
- Hover states with increased opacity and glow intensity

**Forms & Inputs**:
- Glass-style input fields with transparent backgrounds
- Floating labels with smooth transitions
- Focus states with colored border glows

**Buttons**:
- Primary: Solid with gradient backgrounds
- Secondary: Outline variant with blurred backgrounds when over images
- Completion toggles: Circular with liquid animation fills

**Data Displays**:
- Progress indicators with liquid-style fills
- Category tags with semi-transparent colored backgrounds
- Date/time displays with subtle glass containers

**Overlays**:
- Modal dialogs with heavy backdrop blur
- Dropdown menus with translucent backgrounds
- Notification toasts with frosted glass styling

### E. Visual Effects
- **Backdrop Blur**: Heavy use of backdrop-blur-md and backdrop-blur-lg
- **Border Treatments**: Subtle 1px borders with low opacity whites/grays
- **Shadows**: Layered drop shadows with colored glows matching accent colors
- **Animations**: Minimal - only for task completion states and modal transitions

### F. Layout Architecture
- **Main Container**: Full-height glass panel with sidebar navigation
- **Task View**: Card-based layout with masonry-style arrangement
- **Header**: Floating glass bar with search and filters
- **Responsive**: Collapsible sidebar on mobile, stacked card layout

This liquid glass theme creates a modern, premium feel while maintaining excellent usability for task management workflows. The translucent layers and soft glows provide visual depth without overwhelming the functional aspects of the application.