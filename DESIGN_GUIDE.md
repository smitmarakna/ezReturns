# 🎨 Visual Design Guide - ReturnsAI Platform

## Design System

### Typography

- **Headings**: Geist Sans (Bold weights)
- **Body**: Geist Sans (Regular/Medium)
- **Code/IDs**: Geist Mono

### Color System

#### Primary Palette

```
Background:    #ffffff (White)
Page BG:       #f9fafb (Gray 50)
Text Primary:  #0a0a0a (Near Black)
Text Secondary:#6b7280 (Gray 500)
Borders:       #e5e7eb (Gray 200)
```

#### Accent Colors

```
Positive/Money:  #10b981 (Emerald 500) → Saved money, exchanges, low risk
Risk/Warning:    #f43f5e (Rose 500) → Fraud, high risk, refunds
Medium Priority: #f59e0b (Amber 500) → Medium risk
Neutral:         #64748b (Slate 500) → Manual review
```

### Spacing Scale

```
Base unit: 4px (0.25rem)
Common spacings: 4px, 8px, 12px, 16px, 24px, 32px, 48px
Card padding: 24px (p-6) or 32px (p-8)
Page padding: 48px (py-12)
```

## Navigation Bar

```
┌────────────────────────────────────────────────────────────────┐
│ [📦 ReturnsAI]     [My Orders]  │  [Dashboard] [Pre-Delivery] │
│    Smart Returns                 │   Admin Section             │
└────────────────────────────────────────────────────────────────┘
```

**Features**:

- Sticky top position (z-30)
- White background with subtle bottom border
- Left: Brand logo with black icon + name
- Right: Customer links | Divider | Admin links
- Active state: Black background with white text
- Hover state: Gray background

---

## VIEW 1: My Orders (`/orders`)

### Layout

```
┌─────────────────────────────────────────────────────────┐
│  My Orders                                              │
│  View and manage your recent purchases                  │
│                                                         │
│  ┌─────────────────────────────────────────────────┐  │
│  │ [Img]  Classic Denim Jacket         ₹3,499     │  │
│  │        📅 Ordered on 10 February 2024           │  │
│  │        Order ID: ORD-2024-1001  [Delivered]     │  │
│  │        [🟢 Return / Exchange →]                 │  │  ← Emerald Green
│  └─────────────────────────────────────────────────┘  │
│                                                         │
│  ┌─────────────────────────────────────────────────┐  │
│  │ [Img]  Leather Sneakers             ₹4,999     │  │
│  │        📅 Ordered on 5 February 2024            │  │
│  │        Order ID: ORD-2024-0998  [Delivered]     │  │
│  │        [Return / Exchange →]                    │  │  ← Outline style
│  └─────────────────────────────────────────────────┘  │
│                                                         │
│  ┌─────────────────────────────────────────────────┐  │
│  │ [Img]  Casual Cotton T-Shirt        ₹899       │  │
│  │        [Return window closed]                   │  │  ← Gray badge
│  └─────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

**Key Elements**:

- Each card: white background, border, hover shadow
- Product image: 128px square placeholder with gradient
- Most recent order: **Prominent emerald button** with glow effect
- Older orders: Outline button style
- Status badges: Color-coded (delivered = green, returned = rose)
- Smooth staggered animation on page load (100ms delay per card)

---

## VIEW 2: Return Flow (`/return`)

### Step 1: Reason Selection

```
┌─────────────────────────────────────────────────────────┐
│              ● ─────── ○                                │
│           Select your reason                            │
│                                                         │
│  Why are you returning this?                           │
│  Help us understand so we can offer you the best...    │
│                                                         │
│  ┌──────────────────┐  ┌──────────────────┐           │
│  │ [📏] Wrong Size  │  │ [⚠] Damaged      │           │
│  │ Item doesn't fit │  │ Product arrived  │           │
│  └──────────────────┘  └──────────────────┘           │
│  ┌──────────────────┐  ┌──────────────────┐           │
│  │ [🔄] Changed Mind│  │ [👎] Quality     │           │
│  │ No longer need   │  │ Not as expected  │           │
│  └──────────────────┘  └──────────────────┘           │
└─────────────────────────────────────────────────────────┘
```

**Interactions**:

- Hover: Scale 1.02, border darkens
- Click: Border becomes black, proceeds to next step
- Icon + text layout for clarity

### Step 2.5: Verification Upload (if damaged)

```
┌─────────────────────────────────────────────────────────┐
│              ● ─────── ○                                │
│           Upload verification                           │
│                                                         │
│  Upload Verification                                    │
│  Please upload a photo of the product tags...          │
│                                                         │
│  ┌─────────────────────────────────────────────────┐  │
│  │  ╔═══════════════════════════════════════════╗  │  │
│  │  ║         [📤 Upload Icon]                  ║  │  │
│  │  ║    Click to upload or drag and drop       ║  │  │
│  │  ║         PNG, JPG up to 10MB               ║  │  │
│  │  ╚═══════════════════════════════════════════╝  │  │
│  └─────────────────────────────────────────────────┘  │
│                                                         │
│  [← Back]                                              │
└─────────────────────────────────────────────────────────┘
```

**Features**:

- Dashed border upload zone
- Hover effect: background lightens
- Success state: Green banner with checkmark

### Step 2: AI Offer (The Magic!)

```
┌─────────────────────────────────────────────────────────┐
│              ○ ───────  ●                               │
│           Choose your option                            │
│                                                         │
│         ✨ AI-Powered Recommendation                    │
│      We have a better option for you!                   │
│                                                         │
│  ╔═══════════════════════════════════════════════════╗ │
│  ║ RECOMMENDED                                       ║ │  ← Emerald gradient
│  ║  [🔄] Exchange for Size L                        ║ │
│  ║       + Get ₹300 Store Credit                     ║ │
│  ║                                                   ║ │
│  ║  ✓ Instant exchange approval                     ║ │
│  ║  ✓ Free pickup & delivery                        ║ │
│  ║  ✓ Get ₹300 extra credit                         ║ │
│  ║  ✓ Process in 24 hours                           ║ │
│  ║                                                   ║ │
│  ║  [Accept Exchange Offer ✨]                       ║ │  ← Big emerald button
│  ╚═══════════════════════════════════════════════════╝ │
│                                                         │
│  ┌─────────────────────────────────────────────────┐  │
│  │ [🕐] Standard Refund                            │  │  ← Minimal gray style
│  │      Takes 5-7 business days                    │  │
│  │  • Full refund to original payment              │  │
│  │  • Free pickup                                  │  │
│  │  [Request Refund Instead]                       │  │  ← Ghost button
│  └─────────────────────────────────────────────────┘  │
│                                                         │
│  [Change Reason]                                       │
└─────────────────────────────────────────────────────────┘
```

**Visual Hierarchy**:

1. **Exchange (Option A)**:
    - Emerald gradient background (from-emerald-50 to-white)
    - 2px emerald border with subtle glow
    - "RECOMMENDED" badge in top-right
    - Large checkmarks in emerald
    - Prominent CTA button with sparkles
2. **Refund (Option B)**:
    - Plain white background
    - Gray border
    - Smaller text
    - Ghost button (transparent)

---

## VIEW 3: Admin Dashboard (`/admin/dashboard`)

### Top Metrics Row

```
┌──────────────────┐ ┌──────────────────┐ ┌──────────────────┐
│ Revenue Retained │ │ Fraud Blocked    │ │ Logistics Saved  │
│                  │ │                  │ │                  │
│ ₹45,200      [↗]│ │ 14          [🛡] │ │ ₹12,400      [📦]│
│ +12.5% 🟢       │ │ attempts         │ │ +8.3% 🟢        │
└──────────────────┘ └──────────────────┘ └──────────────────┘
     Emerald             Rose                 Emerald
```

### Chart Section

```
┌─────────────────────────────────────────────────────────┐
│ Refunds vs. Exchanges (Last 30 Days)                   │
│                                                         │
│ Week 1      12 Refunds | 25 Exchanges                  │
│ ███▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓       │
│              ↑ Rose    ↑ Emerald (longer bar)          │
│                                                         │
│ Week 2       8 Refunds | 32 Exchanges                  │
│ ██▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓    │
│                                                         │
│ Week 3       6 Refunds | 38 Exchanges                  │
│ █▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ │
│                                                         │
│ Week 4       5 Refunds | 42 Exchanges                  │
│ █▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ │
│                                                         │
│         🟥 Refunds    🟩 Exchanges                      │
└─────────────────────────────────────────────────────────┘
```

**Design Notes**:

- Horizontal stacked bars show proportion
- Animated bar growth (0.8s duration)
- Exchanges clearly dominate → positive trend!
- Percentage labels inside bars if space allows

### Recent Returns Table

```
┌─────────────────────────────────────────────────────────────┐
│ Recent Return Decisions                                     │
├───────────┬────────────┬───────────────┬──────────────────┤
│ Order ID  │ Risk Score │ AI Decision   │ Financial Impact │
├───────────┼────────────┼───────────────┼──────────────────┤
│ ORD-1001  │ [Low 🟢]   │[Auto-Approved]│   +₹1,200 🟢    │
│ ORD-0998  │ [Medium⚠] │[Manual Review]│      ₹0          │
│ ORD-0995  │ [High 🔴]  │[Blocked 🛡]   │   +₹3,500 🟢    │
│ ORD-0992  │ [Low 🟢]   │[Auto-Approved]│     +₹850 🟢    │
└───────────┴────────────┴───────────────┴──────────────────┘
```

**Color Coding**:

- Low Risk: Emerald badge
- Medium Risk: Amber badge
- High Risk: Rose badge
- Positive impact: Green text
- Neutral impact: Gray text

---

## VIEW 4: Pre-Delivery RTO Risk (`/admin/pre-delivery`)

### Summary Cards

```
┌──────────────────┐ ┌──────────────────┐ ┌──────────────────┐
│ Total COD Orders │ │ High Risk Orders │ │ Low Risk Orders  │
│                  │ │                  │ │                  │
│ 5           [🚚]│ │ 2           [⚠]  │ │ 2           [✓]  │
│                  │ │ 🔴               │ │ 🟢               │
└──────────────────┘ └──────────────────┘ └──────────────────┘
```

### Main Table

```
┌──────────────────────────────────────────────────────────────────────────┐
│ Pending COD Orders                                                       │
├─────────────┬──────────────┬─────────┬────────┬────────────┬────────────┤
│ Order ID    │ Customer     │ Pincode │ Amount │ RTO Risk   │ Action     │
├─────────────┼──────────────┼─────────┼────────┼────────────┼────────────┤
│ COD-5421    │ Rahul Sharma │ 110001  │ ₹4,299 │ ████████░░ │[Send       │
│             │              │         │        │ 85% 🔴     │Verification│
│             │              │         │        │            │WhatsApp] 🔴│
├─────────────┼──────────────┼─────────┼────────┼────────────┼────────────┤
│ COD-5420    │ Priya Verma  │ 400001  │ ₹2,899 │ ██░░░░░░░░ │[Ship       │
│             │              │         │        │ 20% 🟢     │Instantly]🟢│
├─────────────┼──────────────┼─────────┼────────┼────────────┼────────────┤
│ COD-5419    │ Amit Kumar   │ 560001  │ ₹3,499 │ ██████░░░░ │[Review] ⚠ │
│             │              │         │        │ 65% ⚠      │            │
├─────────────┼──────────────┼─────────┼────────┼────────────┼────────────┤
│ COD-5418    │ Sneha Patel  │ 380001  │ ₹1,999 │ █░░░░░░░░░ │[Ship       │
│             │              │         │        │ 15% 🟢     │Instantly]🟢│
├─────────────┼──────────────┼─────────┼────────┼────────────┼────────────┤
│ COD-5417    │ Vikram Singh │ 700001  │ ₹5,699 │ █████████░ │[Send       │
│             │              │         │        │ 92% 🔴     │Verification│
│             │              │         │        │            │WhatsApp] 🔴│
└─────────────┴──────────────┴─────────┴────────┴────────────┴────────────┘
```

**Progress Bar Colors**:

- 0-39%: Full emerald → Ship instantly ✅
- 40-69%: Full amber → Manual review ⚠️
- 70-100%: Full rose → Verification required 🚨

**Action Button Logic**:

```
if (rtoRisk >= 70) {
  → Rose button: "Send Verification WhatsApp" 💬
} else if (rtoRisk >= 40) {
  → Outline button: "Review" 👁️
} else {
  → Emerald button: "Ship Instantly" 🚚
}
```

---

## Responsive Breakpoints

### Mobile (< 640px)

- Stack navigation items vertically
- Single column order cards
- Full-width buttons
- Reduced padding (p-4 instead of p-8)

### Tablet (640px - 1024px)

- 2-column metric cards
- Maintain horizontal navigation
- Table scrolls horizontally

### Desktop (> 1024px)

- 3-column metric cards
- Full table width
- Optimal hover states

---

## Animation Timing

```javascript
// Stagger delays
Order cards:      index * 100ms
Metric cards:     index * 100ms
Table rows:       0.8s + (index * 50ms)

// Transitions
Hover states:     200ms ease
Modal open/close: 300ms spring
Progress bars:    500-800ms ease-out
Page transitions: 200ms ease-in-out
```

---

## Hover States

### Cards

```
Default:  shadow-sm border-gray-200
Hover:    shadow-md border-gray-300 (smooth transition)
```

### Buttons

```
Primary (Black):
  Default:  bg-black shadow-lg
  Hover:    bg-gray-800 shadow-xl scale-1.02

Emerald:
  Default:  bg-emerald-500 shadow-emerald-500/20
  Hover:    bg-emerald-600 shadow-emerald-500/30

Rose:
  Default:  bg-rose-500 shadow-rose-500/20
  Hover:    bg-rose-600 shadow-rose-500/30
```

### Table Rows

```
Default:  bg-white
Hover:    bg-gray-50 (subtle highlight)
```

---

## Typography Scale

```
4xl:  36px  →  Page titles
3xl:  30px  →  Card titles, large values
2xl:  24px  →  Section headers
xl:   20px  →  Product names
lg:   18px  →  Offer titles
base: 16px  →  Body text
sm:   14px  →  Secondary text, table cells
xs:   12px  →  Badges, helper text
```

---

## Shadow System

```
sm:   0 1px 2px rgba(0,0,0,0.05)         →  Default cards
md:   0 4px 6px rgba(0,0,0,0.1)          →  Hover cards
lg:   0 10px 15px rgba(0,0,0,0.1)        →  Buttons
xl:   0 20px 25px rgba(0,0,0,0.1)        →  Button hover, modals
2xl:  0 25px 50px rgba(0,0,0,0.15)       →  Modal backdrop

Colored shadows:
emerald-500/20:  Emerald buttons default
emerald-500/30:  Emerald buttons hover
rose-500/20:     Rose buttons default
```

---

## Icon Usage (Lucide React)

```
Navigation:      Package, LayoutDashboard, AlertTriangle, ShoppingBag
Orders:          Calendar, Package, ArrowRight, Check
Return Flow:     Ruler, AlertCircle, RefreshCw, ThumbsDown, Sparkles,
                 Clock, Upload, X
Dashboard:       TrendingUp, Shield, Package, CheckCircle
Pre-Delivery:    MessageSquare, Truck, AlertTriangle, CheckCircle
```

All icons: 16px-20px (w-4 h-4 or w-5 h-5)
Large icons: 24px (w-6 h-6) in metric cards

---

**This design system ensures:**
✓ Premium, polished look
✓ Consistent spacing and colors
✓ Clear visual hierarchy
✓ Smooth, delightful interactions
✓ Mobile-responsive across all views
✓ Ready for production deployment
