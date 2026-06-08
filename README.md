# ReturnsAI - AI-Powered D2C Returns & Exchanges Platform

A premium, modern frontend for an AI-powered Returns & Exchanges platform built with **Next.js**, **React**, **Tailwind CSS**, and **Framer Motion**.

## 🎨 Design Philosophy

This application follows the design principles of premium brands like **Stripe**, **Vercel**, and **Apple**:

- **Clean white/gray canvas** with deep black text
- **Strategic accent colors**:
    - **Emerald Green** (#10b981) for positive actions, money saved, and approvals
    - **Rose Red** (#f43f5e) for risk warnings, fraud alerts, and high-priority items
- **Smooth animations** using Framer Motion
- **Premium hover states** and micro-interactions
- **Mobile-responsive** design
- **Polished UI components** with subtle shadows and transitions

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

The project is already set up with all dependencies. To run it:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📱 Application Views

The platform consists of **4 distinct views** accessible via a clean navigation bar:

### VIEW 1: Customer - "My Orders" (`/orders`)

**Purpose**: Display customer's order history with return/exchange options

**Features**:

- Clean, mobile-responsive list of past orders
- Each order card shows:
    - Product thumbnail placeholder
    - Product name (e.g., "Classic Denim Jacket")
    - Order date (formatted in Indian locale)
    - Order status badge
    - Order price
- **Prominent CTA**: The most recent eligible order displays a highlighted **"Return / Exchange"** button in emerald green
- Older eligible orders show outline-style return buttons
- Orders past the return window display a gray badge
- **Animated entry** for each order card with staggered delays

**Navigation**: Primary entry point (auto-redirect from home)

---

### VIEW 2: Customer - "Adaptive Return Flow" (`/return`)

**Purpose**: Multi-step interactive return process with AI-powered offers

**Features**:

#### Step 1: Return Reason Selection

- 4 clean, selectable cards with icons:
    - Wrong Size (Ruler icon)
    - Damaged (Alert icon)
    - Changed Mind (Refresh icon)
    - Quality Issues (Thumbs Down icon)
- Hover effects with scale animation
- Smooth transitions between steps

#### Step 2.5: Risk Upload (for damaged items only)

- **Drag and drop file upload zone**
- "Please upload a photo of the tags" verification
- Visual feedback on successful upload
- Represents medium-risk user flow

#### Step 2: AI-Powered Offer (The Magic Moment)

This is the **visually striking** split-screen offer state:

**Option A (Highlighted)** - Exchange Offer:

- **Prominent design** with emerald gradient background
- "RECOMMENDED" badge in top-right corner
- Border glow effect in emerald
- Shows: "Exchange for Size L + Get ₹300 Store Credit"
- Benefits list with checkmarks:
    - Instant exchange approval
    - Free pickup & delivery
    - ₹300 extra credit
    - Process in 24 hours
- **Eye-catching CTA** with sparkles icon

**Option B (De-emphasized)** - Standard Refund:

- Minimal gray styling
- Shows "Takes 5-7 days"
- Smaller, ghost-style button
- Clear but not promoted

**Progress Indicator**: Shows step progress with animated transitions

---

### VIEW 3: Admin - "Business Impact Dashboard" (`/admin/dashboard`)

**Purpose**: Professional admin dashboard showing key business metrics

**Features**:

#### Top Row: Metric Cards

3 large metric cards with icons and trends:

1. **Revenue Retained**: ₹45,200 (+12.5% ↑ in emerald)
2. **Fraud Blocked**: 14 attempts (Shield icon in rose)
3. **Logistics Cost Saved**: ₹12,400 (+8.3% ↑ in emerald)

Each card features:

- Large value display
- Icon in colored background
- Trend indicator
- Smooth hover elevation

#### Middle Section: Visual Chart

**"Refunds vs. Exchanges" (Last 30 Days)**:

- Horizontal stacked bar chart
- **Rose bars** for refunds (declining trend)
- **Emerald bars** for exchanges (growing trend)
- Animated width transitions
- Shows exchanges are consistently higher (the goal!)
- Legend at bottom

#### Bottom Section: Recent Return Decisions Table

Professional data table with columns:

- **Order ID**: Monospace font for easy reading
- **Risk Score**: Color-coded badges (Low/Medium/High)
    - Low = Emerald background
    - Medium = Amber background
    - High = Rose background
- **AI Decision**: Badge-based status
    - Auto-Approved = Success badge
    - Manual Review = Neutral badge
    - Blocked = Warning badge
- **Financial Impact**: Color-coded (Green for positive, Red for negative)

All rows have subtle hover effects for better UX.

---

### VIEW 4: Admin - "Pre-Delivery RTO Risk" (`/admin/pre-delivery`)

**Purpose**: Manage Cash-on-Delivery (COD) orders and prevent Return-to-Origin losses before shipping

**Features**:

#### Summary Cards Row

3 metric cards showing:

1. **Total COD Orders**: Count of pending COD orders
2. **High Risk Orders**: Count with rose styling and alert icon
3. **Low Risk Orders**: Count with emerald styling and checkmark icon

#### Main Table: Pending COD Orders

Comprehensive table with:

**Columns**:

- Order ID (monospace)
- Customer Name
- Pincode (monospace)
- Amount (₹)
- **RTO Risk Score**: Visual progress bar
    - 0-39%: Emerald (Low Risk)
    - 40-69%: Amber (Medium Risk)
    - 70-100%: Rose (High Risk)
    - Shows percentage number
    - Animated bar fill
- **Action Column**: Context-aware buttons

**Smart Action Buttons**:

- **High Risk (≥70%)**: Rose "Send Verification WhatsApp" button with message icon
- **Medium Risk (40-69%)**: Outline "Review" button with alert icon
- **Low Risk (<40%)**: Emerald "Ship Instantly" button with truck icon

This allows admins to:

- Instantly ship low-risk orders
- Send WhatsApp verification to high-risk customers before shipping
- Review medium-risk orders manually

**Result**: Dramatically reduces RTO losses by catching fraud/uncertain customers before shipping.

---

## 🏗️ Project Structure

```
openleaf/
├── app/
│   ├── layout.js                    # Root layout with Navigation
│   ├── page.js                      # Home (redirects to /orders)
│   ├── globals.css                  # Global styles
│   ├── orders/
│   │   └── page.js                  # VIEW 1: My Orders
│   ├── return/
│   │   └── page.js                  # VIEW 2: Return Flow
│   └── admin/
│       ├── dashboard/
│       │   └── page.js              # VIEW 3: Business Dashboard
│       └── pre-delivery/
│           └── page.js              # VIEW 4: Pre-Delivery Risk
├── components/
│   ├── Navigation.js                # Main navigation bar
│   ├── ClientLayout.js              # Client wrapper for navigation
│   └── ui/
│       ├── Button.js                # Reusable button with variants
│       ├── Card.js                  # Card and MetricCard components
│       ├── Badge.js                 # Status badges
│       └── Modal.js                 # Animated modal
├── data/
│   └── dummyData.js                 # All dummy JSON data
└── lib/
    └── utils.js                     # Utility functions (cn helper)
```

## 🎯 Key Features

### 1. **Modular & API-Ready**

- All components are designed to easily connect to REST APIs
- Dummy data is centralized in `/data/dummyData.js`
- Simply replace data imports with API calls

### 2. **Premium Animations**

- Framer Motion for smooth page transitions
- Staggered entry animations on lists
- Hover scale effects on interactive elements
- Progress bar animations
- Modal enter/exit transitions

### 3. **Responsive Design**

- Mobile-first approach
- Breakpoints for sm, md, lg screens
- Flexible grid layouts
- Hamburger menu ready (can be added)

### 4. **Accessibility**

- Semantic HTML
- ARIA labels ready
- Keyboard navigation support
- Color contrast ratios optimized

### 5. **Performance**

- Next.js App Router for optimal loading
- Client components only where needed
- Efficient re-renders
- Lazy loading ready

## 🎨 Color Palette

```css
/* Primary Colors */
Black:       #0a0a0a (text, buttons, accents)
White:       #ffffff (backgrounds)
Gray 50:     #f9fafb (page backgrounds)
Gray 100:    #f3f4f6 (card hover states)

/* Accent Colors */
Emerald 500: #10b981 (positive actions, money saved)
Emerald 600: #059669 (hover states)
Rose 500:    #f43f5e (risk, fraud, warnings)
Rose 600:    #e11d48 (hover states)
Amber 500:   #f59e0b (medium risk)
```

## 🔄 Navigation Flow

1. **Home** (`/`) → Auto-redirects to `/orders`
2. **My Orders** (`/orders`) → Click "Return/Exchange" → `/return?orderId=XXX`
3. **Admin Dashboard** (`/admin/dashboard`) → View metrics and decisions
4. **Pre-Delivery Risk** (`/admin/pre-delivery`) → Manage COD orders

## 🧩 Component Library

### Button Variants

- `primary`: Black background (default CTA)
- `secondary`: Gray background
- `emerald`: Green for positive actions
- `rose`: Red for warnings/risk
- `outline`: Bordered, transparent
- `ghost`: Minimal, text-only

### Badge Variants

- `low`: Emerald (Low risk)
- `medium`: Amber (Medium risk)
- `high`: Rose (High risk)
- `success`: Emerald (Auto-approved)
- `warning`: Rose (Blocked/Risk)

## 📊 Dummy Data Details

All data is in `/data/dummyData.js`:

- **orders**: 4 sample orders with varying statuses
- **returnReasons**: 4 return reason options
- **adminMetrics**: 3 KPI cards
- **chartData**: 4 weeks of refunds vs exchanges
- **recentReturns**: 5 recent return decisions
- **preDeliveryOrders**: 5 COD orders with risk scores
- **exchangeOffer**: AI-powered exchange offer details

## 🚢 Deployment

### Vercel (Recommended)

```bash
npm run build
vercel deploy
```

### Other Platforms

```bash
npm run build
npm start
```

## 🔧 Customization

### Update Colors

Edit `/app/globals.css` for theme colors:

```css
:root {
	--background: #ffffff;
	--foreground: #0a0a0a;
}
```

### Connect to API

Replace dummy data imports:

```javascript
// Before
import { orders } from "@/data/dummyData";

// After
const orders = await fetch("/api/orders").then((r) => r.json());
```

### Add Authentication

Wrap routes with auth middleware in `/middleware.js`:

```javascript
export function middleware(request) {
	// Check auth token
	// Redirect if not authenticated
}
```

## 📦 Dependencies

- **next**: 16.1.6 - React framework
- **react**: 19.2.3 - UI library
- **tailwindcss**: ^4 - Styling
- **lucide-react**: Icons
- **framer-motion**: Animations
- **clsx** + **tailwind-merge**: Dynamic class names

## 🎓 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide Icons](https://lucide.dev)

## 📝 Notes

- All images use placeholder backgrounds (can be replaced with real product images)
- WhatsApp verification is mocked (integrate with WhatsApp Business API)
- Risk scores are static dummy data (connect to ML model API)
- File upload is UI-only (needs backend integration)

## 🎉 Next Steps

1. **Connect Backend**: Replace dummy data with API calls
2. **Add Authentication**: Implement user login/signup
3. **Real-time Updates**: Add WebSocket for live dashboard updates
4. **Analytics**: Integrate tracking (Google Analytics, Mixpanel)
5. **Testing**: Add unit tests with Jest and E2E with Playwright
6. **SEO**: Add meta tags and Open Graph images

---

**Built with ❤️ using modern web technologies**

For questions or support, please refer to the component documentation in the code.
