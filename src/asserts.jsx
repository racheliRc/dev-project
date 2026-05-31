asserts=[
    console.assert(formatUSD(1048) === "$1,048.00", "USD formatter should include commas and cents"),
    console.assert(getSubtotal([{ retailPrice: 10, qty: 2 }]) === 20, "Subtotal should multiply price by qty"),
    console.assert(getShipping([{ weight: 1.2, qty: 1 }]) === 24, "Shipping should round weight up and multiply by 12"),
    console.assert(getShipping([]) === 0, "Empty cart shipping should be zero"),
    console.assert(getCouponDiscount(100, "JAWBONE10") === 10, "JAWBONE10 should apply 10% discount"),
    console.assert(getCouponDiscount(100, "CONTRACTOR-OREN") === 15, "Contractor coupons should apply 15% discount"),
    console.assert(getCouponDiscount(100, "BAD") === 0, "Invalid coupons should not apply a discount"),
    console.assert(getStoreScoreEarnings(1000) === 50, "Store Score should earn 5% of referred purchases"),
    console.assert(getStoreCreditToApply(80, 120) === 80, "Store credit cannot exceed available credit"),
    console.assert(getStoreCreditToApply(200, 120) === 120, "Store credit cannot exceed subtotal after discount"),
    console.assert(typeof createNavigation === "function", "Navigation helper should be available for product back behavior"),
    console.assert(products.some((product) => product.inStock === false), "Catalog should include at least one out-of-stock product state"),
    console.assert(products.filter((product) => product.inStock !== false).length === 3, "In-stock availability filter should show three demo products"),
    console.assert(screens.includes("privacy") && screens.includes("terms"), "Legal pages should include privacy and terms routes"),
    console.assert(app_page_bg.includes("radial-gradient"), "App pages should use subtle gradient background"),
    console.assert(mockOrders.length > 0, "Account orders tab should have real order data to render"),
    console.assert(referredOrders.length > 0, "Contractor account tab should have real referred order data to render"),
    console.assert(adminUsers.some((user) => user.type === "Contractor"), "Admin panel should include contractor user management data"),
    console.assert(adminInvoices.length > 0, "Admin panel should include invoice management data"),

]

