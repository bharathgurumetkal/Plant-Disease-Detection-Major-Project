# 🎨 Visual Design Guide - AI Plant Intelligence Lab

## Design Philosophy

This is NOT a college project. This is a **premium AgriTech SaaS platform** that competes with modern AI startups.

## Color System

### Primary Palette

```css
/* Neon Green Accents */
--green-400: #34d399 --green-500: #10b981 /* Primary brand */
  --green-600: #059669 /* Dark Forest Background */ --forest-dark: #0a1f0f
  --ocean-dark: #0d1b2a --charcoal: #0f1419 /* Gradient Background */
  background: linear-gradient(135deg, #0a1f0f 0%, #0d1b2a 50%, #0f1419 100%);
```

### Severity Colors

- **Healthy** (0-30%): Green `#10b981`
- **At Risk** (30-60%): Amber `#f59e0b`
- **Critical** (60-100%): Red `#ef4444`

## Typography

### Font Families

```css
/* Display/Headings */
font-family: "Space Grotesk", system-ui, sans-serif;

/* Body Text */
font-family: "Inter", system-ui, sans-serif;
```

### Font Sizes

- **Hero Title**: 5xl-7xl (48px-72px)
- **Section Headings**: 2xl-4xl (24px-36px)
- **Body Text**: base-lg (16px-18px)
- **Small Text**: sm-xs (12px-14px)

## Glassmorphism

### Standard Glass

```css
.glass {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
}
```

### Strong Glass

```css
.glass-strong {
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(30px);
  border: 1px solid rgba(255, 255, 255, 0.15);
  box-shadow: 0 12px 40px 0 rgba(0, 0, 0, 0.5);
}
```

## Glow Effects

### Green Glow

```css
.glow-green {
  box-shadow:
    0 0 20px rgba(16, 185, 129, 0.3),
    0 0 40px rgba(16, 185, 129, 0.2),
    0 0 60px rgba(16, 185, 129, 0.1);
}
```

### Strong Green Glow

```css
.glow-green-strong {
  box-shadow:
    0 0 30px rgba(16, 185, 129, 0.5),
    0 0 60px rgba(16, 185, 129, 0.3),
    0 0 90px rgba(16, 185, 129, 0.2);
}
```

## Animations

### Gradient Text

```css
.gradient-text {
  background: linear-gradient(90deg, #10b981, #34d399, #6ee7b7);
  background-size: 200% auto;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: gradient-shift 3s ease infinite;
}
```

### Floating Particles

```css
@keyframes float {
  0%,
  100% {
    transform: translateY(0px) rotate(0deg);
  }
  50% {
    transform: translateY(-20px) rotate(5deg);
  }
}
```

### Scan Line

```css
@keyframes scan {
  0% {
    top: 0%;
  }
  100% {
    top: 100%;
  }
}
```

### Pulse Glow

```css
@keyframes pulse-glow {
  0%,
  100% {
    box-shadow: 0 0 20px rgba(16, 185, 129, 0.3);
  }
  50% {
    box-shadow: 0 0 40px rgba(16, 185, 129, 0.6);
  }
}
```

## Component Styling

### Buttons

#### Primary CTA

```jsx
<button
  className="
  px-6 py-3 
  bg-gradient-to-r from-green-500 to-green-600 
  hover:from-green-600 hover:to-green-700 
  rounded-xl 
  font-bold text-white 
  shadow-2xl hover:shadow-green-500/50 
  transition-all 
  glow-green
"
>
  Start AI Analysis
</button>
```

#### Secondary Button

```jsx
<button
  className="
  px-6 py-3 
  glass-strong 
  hover:glow-green 
  rounded-xl 
  font-semibold text-white 
  border border-green-500/30
  transition-all
"
>
  Take Photo
</button>
```

### Cards

#### Feature Card

```jsx
<div
  className="
  glass 
  rounded-2xl 
  p-6 
  border border-green-500/20 
  hover:border-green-500/50 
  transition-all 
  hover:glow-green
"
>
  {/* Content */}
</div>
```

#### Dashboard Card

```jsx
<div
  className="
  glass-strong 
  rounded-2xl 
  p-8 
  shadow-xl
"
>
  {/* Content */}
</div>
```

### Upload Zone

```jsx
<div
  className="
  glass 
  rounded-2xl 
  p-12 
  border-2 border-dashed 
  border-green-500/30 
  hover:border-green-400/50 
  hover:glow-green 
  transition-all
"
>
  {/* Upload content */}
</div>
```

## Spacing System

```css
/* Padding */
p-4: 1rem (16px)
p-6: 1.5rem (24px)
p-8: 2rem (32px)
p-12: 3rem (48px)

/* Margin */
mb-4: 1rem (16px)
mb-6: 1.5rem (24px)
mb-8: 2rem (32px)
mb-16: 4rem (64px)

/* Gap */
gap-4: 1rem (16px)
gap-6: 1.5rem (24px)
gap-8: 2rem (32px)
```

## Border Radius

```css
rounded-lg: 0.5rem (8px)
rounded-xl: 0.75rem (12px)
rounded-2xl: 1rem (16px)
rounded-3xl: 1.5rem (24px)
rounded-full: 9999px
```

## Shadows

```css
/* Standard */
shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1)

/* Extra Large */
shadow-2xl: 0 25px 50px -12px rgba(0, 0, 0, 0.25)

/* Colored */
shadow-green-500/50: Green shadow at 50% opacity
```

## Responsive Breakpoints

```css
/* Mobile First */
sm: 640px   /* Small devices */
md: 768px   /* Medium devices */
lg: 1024px  /* Large devices */
xl: 1280px  /* Extra large devices */
2xl: 1536px /* 2X Extra large devices */
```

## Motion Principles

### Timing

- **Fast**: 150ms - Micro-interactions
- **Normal**: 300ms - Standard transitions
- **Slow**: 500ms - Page transitions
- **Very Slow**: 1000ms+ - Dramatic effects

### Easing

```javascript
// Framer Motion
transition={{
  type: 'spring',
  stiffness: 200,
  damping: 20
}}

// CSS
transition: all 0.3s ease-in-out;
```

### Animation Delays

```javascript
// Stagger children
{
  items.map((item, index) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      {item}
    </motion.div>
  ));
}
```

## Accessibility

### Contrast Ratios

- **Text on Dark BG**: White (#ffffff) or Light Gray (#e0e0e0)
- **Primary Actions**: High contrast green (#10b981)
- **Secondary Text**: Medium Gray (#9ca3af)

### Focus States

```css
focus:outline-none
focus:ring-2
focus:ring-green-500
focus:ring-offset-2
```

## Best Practices

### ✅ DO

- Use glassmorphism for cards and overlays
- Add glow effects on hover
- Implement smooth transitions (300ms)
- Use gradient text for headings
- Add micro-animations to buttons
- Maintain consistent spacing
- Use semantic HTML

### ❌ DON'T

- Use plain solid colors
- Skip hover effects
- Use harsh transitions
- Mix too many animation speeds
- Overcrowd the UI
- Use default browser styles
- Ignore mobile responsiveness

## Component Checklist

Every component should have:

- [ ] Glassmorphism background
- [ ] Smooth hover effects
- [ ] Proper spacing (p-6 or p-8)
- [ ] Rounded corners (rounded-xl or rounded-2xl)
- [ ] Framer Motion animations
- [ ] Mobile responsive design
- [ ] Semantic HTML structure
- [ ] Accessible color contrast

## Premium Touches

1. **Floating Particles**: Animated background elements
2. **Gradient Text**: Animated gradient on headings
3. **Glow on Hover**: Subtle glow effects
4. **Smooth Transitions**: All state changes animated
5. **Loading States**: Shimmer and pulse effects
6. **Micro-interactions**: Button scale on click
7. **Progress Indicators**: Animated progress bars
8. **Count-up Animations**: Numbers animate to final value

---

**Remember**: Every pixel matters. This is a premium product, not a prototype.
