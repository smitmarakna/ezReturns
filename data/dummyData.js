// Dummy JSON data for all states

export const orders = [
	{
		id: "ORD-2024-1001",
		productName: "Classic Denim Jacket",
		productImage: "/api/placeholder/150/150",
		date: "2024-02-10",
		status: "Delivered",
		price: "₹3,499",
		canReturn: true,
	},
	{
		id: "ORD-2024-0998",
		productName: "Leather Sneakers",
		productImage: "/api/placeholder/150/150",
		date: "2024-02-05",
		status: "Delivered",
		price: "₹4,999",
		canReturn: true,
	},
	{
		id: "ORD-2024-0987",
		productName: "Casual Cotton T-Shirt",
		productImage: "/api/placeholder/150/150",
		date: "2024-01-28",
		status: "Delivered",
		price: "₹899",
		canReturn: false,
	},
	{
		id: "ORD-2024-0945",
		productName: "Premium Wool Coat",
		productImage: "/api/placeholder/150/150",
		date: "2024-01-15",
		status: "Returned",
		price: "₹8,999",
		canReturn: false,
	},
];

export const returnReasons = [
	{
		id: "size",
		label: "Wrong Size",
		icon: "Ruler",
		description: "Item doesn't fit properly",
	},
	{
		id: "damaged",
		label: "Damaged",
		icon: "AlertCircle",
		description: "Product arrived damaged",
	},
	{
		id: "changed-mind",
		label: "Changed Mind",
		icon: "RefreshCw",
		description: "No longer need this item",
	},
	{
		id: "quality",
		label: "Quality Issues",
		icon: "ThumbsDown",
		description: "Not as expected",
	},
];

export const inventoryMetrics = [
	{
		id: "revenue",
		label: "Revenue Retained",
		value: "12,200",
		change: "+12.5%",
		icon: "TrendingUp",
		trend: "up",
		color: "emerald",
	},
	{
		id: "ai_hours_saved",
		label: "Manual Hours Saved",
		value: "142 hrs",
		change: "+85%",
		icon: "Clock", // Make sure to import Clock from lucide-react
		trend: "up",
		color: "emerald",
		highlighted: true,
	},
	{
		id: "fraud",
		label: "Fraud Blocked",
		value: "14",
		subtitle: "attempts this month",
		icon: "Shield",
		color: "rose",
	},
	{
		id: "logistics",
		label: "Logistics Cost Saved",
		value: "7,400",
		change: "+8.3%",
		icon: "Package",
		trend: "up",
		color: "emerald",
	},
];

export const returnReasonsData = [
	{
		id: "size_fit",
		label: "Size & Fit Issues",
		count: 127,
		percentage: 42,
		color: "rgb(239, 68, 68)", // red-500
	},
	{
		id: "quality",
		label: "Quality Concerns",
		count: 89,
		percentage: 29,
		color: "rgb(251, 146, 60)", // orange-400
	},
	{
		id: "color_mismatch",
		label: "Color/Style Mismatch",
		count: 54,
		percentage: 18,
		color: "rgb(251, 191, 36)", // amber-400
	},
	{
		id: "delivery_issues",
		label: "Delivery/Packaging Issues",
		count: 33,
		percentage: 11,
		color: "rgb(156, 163, 175)", // gray-400
	},
];

export const qualityAlerts = [
	{
		id: "alert_001",
		severity: "critical",
		product: "Classic Denim Jacket",
		issue: "23% return rate due to wrong size guide",
		timestamp: "2 hours ago",
		action: "Update Size Guide",
	},
	{
		id: "alert_002",
		severity: "warning",
		product: "Leather Sneakers",
		issue: "Color mismatch reported in 15% of orders",
		timestamp: "5 hours ago",
		action: "Review Product Photos",
	},
	{
		id: "alert_003",
		severity: "critical",
		product: "Premium Wool Coat",
		issue: "Packaging damage in 18% of shipments",
		timestamp: "1 day ago",
		action: "Change Packaging",
	},
];

export const problematicSKUs = [
	{
		id: "sku_001",
		productName: "Classic Denim Jacket",
		category: "Outerwear",
		sku: "CDJ-M-2024",
		returnRate: 23,
		primaryIssue: "Size Guide Inaccurate",
		suggestedAction: "Update Size Chart",
	},
	{
		id: "sku_002",
		productName: "Premium Wool Coat",
		category: "Outerwear",
		sku: "PWC-L-2024",
		returnRate: 18,
		primaryIssue: "Packaging Damage",
		suggestedAction: "Change Packaging",
	},
	{
		id: "sku_003",
		productName: "Leather Sneakers",
		category: "Footwear",
		sku: "LS-42-2024",
		returnRate: 15,
		primaryIssue: "Color Mismatch",
		suggestedAction: "Update Photos",
	},
	{
		id: "sku_004",
		productName: "Casual Cotton T-Shirt",
		category: "Apparel",
		sku: "CCT-XL-2024",
		returnRate: 12,
		primaryIssue: "Fabric Quality",
		suggestedAction: "Review Supplier",
	},
];

export const chartData = {
	labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
	refunds: [12, 8, 6, 5],
	exchanges: [25, 32, 38, 42],
};

// export const recentReturns = [
// 	{
// 		orderId: "ORD-1001",
// 		riskScore: "Low",
// 		aiDecision: "Auto-Approved",
// 		financialImpact: "+₹1,200",
// 		impact: "positive",
// 	},
// 	{
// 		orderId: "ORD-0998",
// 		riskScore: "Medium",
// 		aiDecision: "Manual Review",
// 		financialImpact: "₹0",
// 		impact: "neutral",
// 	},
// 	{
// 		orderId: "ORD-0995",
// 		riskScore: "High",
// 		aiDecision: "Blocked",
// 		financialImpact: "+₹3,500",
// 		impact: "positive",
// 	},
// 	{
// 		orderId: "ORD-0992",
// 		riskScore: "Low",
// 		aiDecision: "Auto-Approved",
// 		financialImpact: "+₹850",
// 		impact: "positive",
// 	},
// 	{
// 		orderId: "ORD-0988",
// 		riskScore: "Medium",
// 		aiDecision: "Auto-Approved",
// 		financialImpact: "+₹2,100",
// 		impact: "positive",
// 	},
// ];

export const recentReturns = [
	{
		orderId: "ORD-1001",
		riskScore: "Low",
		aiDecision: "Auto-Approved",
		financialImpact: "+₹1,200",
		impact: "positive",
	},
	{
		orderId: "ORD-0998",
		riskScore: "Medium",
		aiDecision: "Manual Review",
		financialImpact: "₹0",
		impact: "neutral",
	},
	{
		orderId: "ORD-0995",
		riskScore: "High",
		aiDecision: "Blocked",
		financialImpact: "+₹3,500",
		impact: "positive",
	},
	{
		orderId: "ORD-0992",
		riskScore: "Low",
		aiDecision: "Auto-Approved",
		financialImpact: "+₹850",
		impact: "positive",
	},
	{
		orderId: "ORD-0988",
		riskScore: "Medium",
		aiDecision: "Auto-Approved",
		financialImpact: "+₹2,100",
		impact: "positive",
	},
];

export const preDeliveryOrders = [
	{
		orderId: "COD-2024-5421",
		customerName: "Rahul Sharma",
		pincode: "110001",
		paymentMethod: "COD",
		rtoRisk: 85,
		amount: "₹4,299",
	},
	{
		orderId: "COD-2024-5420",
		customerName: "Priya Verma",
		pincode: "400001",
		paymentMethod: "COD",
		rtoRisk: 20,
		amount: "₹2,899",
	},
	{
		orderId: "COD-2024-5419",
		customerName: "Amit Kumar",
		pincode: "560001",
		paymentMethod: "COD",
		rtoRisk: 65,
		amount: "₹3,499",
	},
	{
		orderId: "COD-2024-5418",
		customerName: "Sneha Patel",
		pincode: "380001",
		paymentMethod: "COD",
		rtoRisk: 15,
		amount: "₹1,999",
	},
	{
		orderId: "COD-2024-5417",
		customerName: "Vikram Singh",
		pincode: "700001",
		paymentMethod: "COD",
		rtoRisk: 92,
		amount: "₹5,699",
	},
];

export const exchangeOffer = {
	orderId: "ORD-2024-1001",
	productName: "Classic Denim Jacket",
	currentSize: "M",
	reason: "size",
	options: {
		exchange: {
			title: "Exchange for Size L",
			bonus: "₹300 Store Credit",
			benefits: [
				"Instant exchange approval",
				"Free pickup & delivery",
				"Get ₹300 extra credit",
				"Process in 24 hours",
			],
			highlighted: true,
		},
		refund: {
			title: "Standard Refund",
			timeline: "5-7 business days",
			benefits: ["Full refund to original payment method", "Free pickup"],
			highlighted: false,
		},
	},
};

// Conversational Return Chat Flow
export const chatConversation = [
	{
		id: 1,
		type: "bot",
		message:
			"Hi there! 👋 I see you want to return the **Classic Denim Jacket**. What seems to be the issue?",
		timestamp: "2024-02-14 16:00:00",
	},
	{
		id: 2,
		type: "options",
		options: [
			{ id: "size-small", label: "Size is too small", selected: true },
			{ id: "size-large", label: "Size is too large", selected: false },
			{ id: "damaged", label: "Damaged product", selected: false },
			{
				id: "quality",
				label: "Quality not as expected",
				selected: false,
			},
			{ id: "changed-mind", label: "Changed my mind", selected: false },
		],
	},
	{
		id: 3,
		type: "user",
		message: "Size is too small",
		timestamp: "2024-02-14 16:00:15",
	},
	{
		id: 4,
		type: "bot",
		message:
			"Got it! This jacket runs a bit tight. We have a **Size L** in stock right now. To make this right, I can offer you an instant exchange plus some extra credit, or we can process a standard refund.",
		timestamp: "2024-02-14 16:00:20",
	},
	{
		id: 5,
		type: "action-cards",
		cards: [
			{
				id: "exchange",
				title: "Exchange for Size L",
				subtitle: "+ ₹300 Store Credit",
				benefits: [
					"✓ Instant approval",
					"✓ Free pickup & delivery",
					"✓ ₹300 bonus credit",
					"✓ Ships within 24hrs",
				],
				highlighted: true,
				savings: "Save ₹300 + hassle-free",
				selected: true,
			},
			{
				id: "refund",
				title: "Standard Refund",
				subtitle: "5-7 business days",
				benefits: ["• Full refund", "• Free pickup"],
				highlighted: false,
				selected: false,
			},
		],
	},
	{
		id: 6,
		type: "user",
		message: "Exchange for Size L + ₹300 Credit",
		timestamp: "2024-02-14 16:00:35",
	},
	{
		id: 7,
		type: "bot",
		message:
			"Great choice! 🎉 Just to verify the item's condition, please upload a quick photo showing the product tags intact.",
		timestamp: "2024-02-14 16:00:40",
	},
	{
		id: 8,
		type: "file-upload",
		uploadFields: [
			{ id: "front", label: "Front Image", required: true },
			{ id: "invoice", label: "Invoice/Tags", required: true },
		],
	},
];

// Journey steps for the return process
export const journeySteps = [
	{
		id: 1,
		title: "Verify Item",
		description: "Tell us what's wrong",
		status: "completed",
	},
	{
		id: 2,
		title: "Identify Issue",
		description: "Select the reason",
		status: "completed",
	},
	{
		id: 3,
		title: "Resolution",
		description: "Choose your option",
		status: "active",
	},
	{
		id: 4,
		title: "Pickup",
		description: "Schedule collection",
		status: "pending",
	},
];
