# 🎨 Fleet trip logger Color System

Complete color palette and usage guide for the Electronic Logging Device (ELD) Trip Planner web application.

---

## 📊 Color Palette Reference

### Primary Colors
| Name | HEX Code | Usage |
|------|----------|-------|
| **Primary Blue** | `#2158C1` | Headers, main buttons, "Plan Trip" button, primary text & actions |
| **Light Blue** | `#2196F3` | Secondary buttons, info text, driving routes |

### Status Colors (Log Types)
These colors represent the different operational states in ELD logging:

| Status | HEX Code | Usage |
|--------|----------|-------|
| **Driving** | `#2196F3` | Blue - Map route lines, driving status in logs |
| **On Duty** | `#FF9800` | Orange - Break tags, on-duty status in logs |
| **Sleeper Berth** | `#9C27B0` | Purple - Fuel stops, sleeper berth log entries |
| **Off Duty** | `#757575` | Grey - Background elements, off-duty status |

### Semantic Colors
| Type | HEX Code | Usage |
|------|----------|-------|
| **Success** | `#4CAF50` | Green - Dropoff markers, positive cycle values |
| **Warning** | `#FF9800` | Orange - Warnings, alerts |
| **Error** | `#F44336` | Red - Errors, critical issues |
| **Info** | `#2196F3` | Blue - Informational messages |

### Layout & UI Colors
| Element | HEX Code | Usage |
|---------|----------|-------|
| **Background** | `#F8F9FA` | Main app background |
| **Card/Panel** | `#FFFFFF` | Content containers, cards |
| **Border/Stroke** | `#E0E0E0` | Dividers, input borders, separators |
| **Primary Text** | `#212121` | Main text content |
| **Secondary Text** | `#757575` | Secondary text, descriptions |
| **Muted Text** | `#9E9E9E` | Placeholder text, hints |

---

## 💻 Implementation & Usage

### Option 1: Using JavaScript/React

Import the color constants from the colors library:

```jsx
import { colors, getStatusColor, getStatusInfo } from '@/lib/colors';

// Direct color access
<button style={{ backgroundColor: colors.primary.blue }}>
  Plan Trip
</button>

// Using helper functions
const drivingColor = getStatusColor('driving');
const statusInfo = getStatusInfo('onDuty');

// Result: { label: 'On Duty', color: '#FF9800' }
```

**Available objects:**
- `colors.primary` - Primary brand colors
- `colors.status` - Log status colors
- `colors.semantic` - Success, warning, error, info
- `colors.layout` - Background, card, border colors
- `colors.text` - Text color variants

### Option 2: Using CSS/Tailwind Variables

CSS custom properties are automatically available in all stylesheets:

```css
/* Using the custom properties */
.button {
  background-color: var(--eld-primary-blue);
  color: var(--eld-text-primary);
  border: 1px solid var(--eld-border);
}

.status-badge {
  background-color: var(--eld-driving);
}

.on-duty-indicator {
  background-color: var(--eld-on-duty);
}
```

**Available CSS variables:**
```css
/* Primary */
--eld-primary-blue: #2158C1;
--eld-driving: #2196F3;

/* Status */
--eld-on-duty: #FF9800;
--eld-sleeper-berth: #9C27B0;
--eld-off-duty: #757575;

/* Semantic */
--eld-success: #4CAF50;

/* Layout */
--eld-background: #F8F9FA;
--eld-card: #FFFFFF;
--eld-border: #E0E0E0;

/* Text */
--eld-text-primary: #212121;
--eld-text-secondary: #757575;
--eld-text-muted: #9E9E9E;
```

### Option 3: Tailwind CSS Classes

You can use the CSS variables with Tailwind by creating utility classes or using inline styles:

```jsx
<div className="px-4 py-2 rounded" style={{ backgroundColor: colors.status.driving }}>
  Driving
</div>
```

Or define custom Tailwind classes in your CSS:

```css
@layer components {
  .btn-primary {
    @apply px-4 py-2 rounded font-semibold;
    background-color: var(--eld-primary-blue);
    color: var(--eld-text-primary);
  }

  .status-badge {
    @apply inline-block px-2 py-1 rounded text-sm font-medium;
  }

  .status-driving {
    background-color: var(--eld-driving);
  }
}
```

---

## 📱 Component Examples

### Status Badge Component

```jsx
import { getStatusInfo } from '@/lib/colors';

function StatusBadge({ status }) {
  const info = getStatusInfo(status);
  
  return (
    <span
      style={{
        backgroundColor: info.color,
        color: '#fff',
        padding: '4px 8px',
        borderRadius: '4px',
        fontSize: '12px',
        fontWeight: '500',
      }}
    >
      {info.label}
    </span>
  );
}

// Usage
<StatusBadge status="driving" />      // Blue badge
<StatusBadge status="onDuty" />       // Orange badge
<StatusBadge status="sleeperBerth" /> // Purple badge
<StatusBadge status="offDuty" />      // Grey badge
```

### Log Entry Component

```jsx
import { colors } from '@/lib/colors';

function LogEntry({ type, timestamp, duration }) {
  const statusColor = {
    driving: colors.status.driving,
    onDuty: colors.status.onDuty,
    sleeperBerth: colors.status.sleeperBerth,
    offDuty: colors.status.offDuty,
  }[type];

  return (
    <div
      style={{
        borderLeft: `4px solid ${statusColor}`,
        backgroundColor: colors.layout.card,
        padding: '12px',
        borderRadius: '4px',
      }}
    >
      <p style={{ color: colors.text.primary, fontWeight: '500' }}>
        {type.toUpperCase()}
      </p>
      <p style={{ color: colors.text.secondary, fontSize: '12px' }}>
        {timestamp} • {duration}
      </p>
    </div>
  );
}
```

### Map Marker Colors

```jsx
// For map integration (Google Maps, Mapbox, Leaflet, etc.)

const markerColors = {
  // Current location
  current: colors.primary.blue,
  
  // Stops
  drivingRoute: colors.status.driving,
  fuelStop: colors.status.sleeperBerth,
  breakLocation: colors.status.onDuty,
  dropoff: colors.semantic.success,
  
  // Status indicators
  active: colors.semantic.success,
  warning: colors.semantic.warning,
  error: colors.semantic.error,
};

// Usage in Leaflet/Google Maps
const marker = L.circleMarker([lat, lng], {
  color: markerColors.drivingRoute,
  radius: 8,
  weight: 2,
  opacity: 1,
  fillOpacity: 0.8,
});
```

---

## 🎯 Best Practices

1. **Use Helper Functions** - Prefer `getStatusColor()` and `getStatusInfo()` for status-related colors to keep your code DRY.

2. **Maintain Consistency** - Always use the color constants, never hardcode hex codes in components.

3. **Semantic Meaning** - Use status colors to represent their actual meaning (driving = blue, on duty = orange, etc.).

4. **Accessibility** - Ensure sufficient contrast for text. The light backgrounds (#FFFFFF, #F8F9FA) work well with dark text (#212121).

5. **Dark Mode** - CSS variables are already defined in both light and dark modes. They'll automatically switch when `.dark` class is applied.

6. **Map Integration** - For route visualization, use the specific status colors to match your UI and help users quickly identify route segments.

---

## 📁 Files & Structure

```
src/
├── lib/
│   └── colors.js              # Color constants and helper functions
├── components/
│   └── ColorPaletteDemo.jsx   # Interactive color palette demo
├── index.css                   # CSS variables (--eld-*)
└── ...
```

---

## 🔄 Updating Colors

To update or add new colors:

1. **Edit** [`src/lib/colors.js`](src/lib/colors.js) - Update JavaScript constants
2. **Edit** [`src/index.css`](src/index.css) - Update CSS variables in `:root` and `.dark`
3. **Test** - Run the demo component to verify visual consistency

---

## 📝 Quick Reference

**Most Used Colors in ELD Apps:**
- Status logs: Use `colors.status[type]` or `getStatusColor(type)`
- Buttons: Use `colors.primary.blue`
- Cards/containers: Use `colors.layout.card` background
- Text: Use `colors.text.primary` for main, `colors.text.secondary` for secondary
- Borders: Use `colors.layout.border`
- Map routes: Use the specific `colors.status.*` color that matches the log type

---

For implementation questions or color adjustments, see the demo component at [`src/components/ColorPaletteDemo.jsx`](src/components/ColorPaletteDemo.jsx).
