// <!-- Sinh viên: [Nguyễn Bình Dương] | MSSV: [24DCNT0012] | Lớp: [14A-CNTT] | Ngày nộp: [24/05/2026] -->
// Dự án môn học: Thiết kế Web Thể thao Chuyên nghiệp - APEX ARENA

/* ==========================================================================
   1. CƠ SỞ DỮ LIỆU GIẢ LẬP (MOCK DATABASE)
   ========================================================================== */

// Danh sách các sản phẩm thể thao cao cấp
const PRODUCTS_DB = [
    {
        id: "p1",
        name: "Giày Chạy Bộ APEX SPEED PRO Carbon",
        category: "Chạy Bộ",
        categoryCode: "chay-bo",
        price: 4850000,
        originalPrice: 5500000,
        rating: 4.9,
        reviews: 128,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600&auto=format&fit=crop",
        badge: "Hot",
        badgeColor: "orange",
        description: "Dòng giày chạy chuyên nghiệp đỉnh cao đột phá với tấm sợi Carbon nguyên khối siêu cứng và lớp đệm ZoomX phản hồi năng lượng ưu việt. Thiết kế ôm chân Aero-knit mang lại hiệu năng khí động học tối ưu cho mọi đường chạy marathon.",
        specs: [
            { label: "Trọng lượng", value: "185g (size 42)" },
            { label: "Công nghệ đế", value: "ZoomX Carbon Plate" },
            { label: "Chất liệu thân", value: "Vải dệt Flyknit Aero siêu nhẹ" },
            { label: "Độ lệch gót-mũi", value: "8 mm" }
        ],
        sizes: [39, 40, 41, 42, 43],
        colors: ["#ff6b2b", "#10b981", "#1e293b"], // Cam, xanh, đen
        youtubeId: "W4y8fK1oM_c" // Nike Running ad
    },
    {
        id: "p2",
        name: "Quả Bóng Đá APEX CHAMPIONSHIP FIFA",
        category: "Bóng Đá",
        categoryCode: "bong-da",
        price: 2150000,
        originalPrice: 2500000,
        rating: 4.8,
        reviews: 95,
        image: "apex_soccer_ball.png",
        badge: "FIFA Approved",
        badgeColor: "amber",
        description: "Bóng thi đấu chính thức đạt tiêu chuẩn chất lượng FIFA Quality Pro. Công nghệ ép nhiệt không đường may Thermo-bonded giảm thiểu hấp thụ nước, đảm bảo quỹ đạo bay cực kỳ chuẩn xác và cảm giác tiếp xúc bóng đầm tay hoàn hảo.",
        specs: [
            { label: "Tiêu chuẩn", value: "FIFA Quality Pro" },
            { label: "Cấu trúc vỏ", value: "12 tấm ép nhiệt Thermo-bonded" },
            { label: "Ruột bóng", value: "Cao su Latex mật độ cao" },
            { label: "Chu vi", value: "68.5 - 69.5 cm" }
        ],
        sizes: [4, 5],
        colors: ["#ffffff", "#eab308"], // Trắng, vàng
        youtubeId: "vBvPz77mS50" // Champions league official ball
    },
    {
        id: "p3",
        name: "Áo Đấu CLB APEX PRO Jersey 2026",
        category: "Bóng Đá",
        categoryCode: "bong-da",
        price: 850000,
        originalPrice: 1050000,
        rating: 4.7,
        reviews: 210,
        image: "apex_jersey.png",
        badge: "New",
        badgeColor: "orange",
        description: "Áo thi đấu chính thức với công nghệ dệt 3D sợi vải Dry-Fit siêu thoáng mát, hút mồ hôi cực nhanh và khô ráo tức thì. Sợi vải kháng khuẩn, chống tia UV bảo vệ da trong các trận đấu ngoài trời nắng gắt.",
        specs: [
            { label: "Công nghệ dệt", value: "Dry-Fit 3D Airflow" },
            { label: "Chất liệu", value: "100% Polyester tái chế thân thiện môi trường" },
            { label: "Trọng lượng", value: "110g" },
            { label: "Chống nắng", value: "UPF 50+" }
        ],
        sizes: ["S", "M", "L", "XL"],
        colors: ["#1e3a8a", "#dc2626", "#111827"], // Xanh, đỏ, đen
        youtubeId: "WnS9fR4C_gE"
    },
    {
        id: "p4",
        name: "Giày Bóng Rổ APEX DUNK FORCE II",
        category: "Bóng Rổ",
        categoryCode: "bong-ro",
        price: 3650000,
        originalPrice: 4200000,
        rating: 4.9,
        reviews: 84,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=600&auto=format&fit=crop", // баскетбольные кроссовки
        badge: "Pro",
        badgeColor: "orange",
        description: "Được thiết kế chuyên biệt cho các cú nhảy bật cao và chuyển hướng đột ngột đột phá. Lớp đệm khí kép Zoom Air trải dọc toàn bộ bàn chân giúp giảm chấn lực tiếp đất hiệu quả và hỗ trợ lực bật nhảy tối đa.",
        specs: [
            { label: "Công nghệ đệm", value: "Double Zoom Air Cushioning" },
            { label: "Thân giày", value: "Da tổng hợp kết hợp lưới cường lực" },
            { label: "Đế ngoài", value: "Cao su nguyên chất vân xương cá bám sân" },
            { label: "Cổ giày", value: "Cổ cao đệm foam bảo vệ cổ chân" }
        ],
        sizes: [40, 41, 42, 43, 44],
        colors: ["#111827", "#f97316", "#ffffff"], // Đen, cam, trắng
        youtubeId: "T9_VvEa98Dk"
    },
    {
        id: "p5",
        name: "Vợt Tennis APEX AERO GOLD EDITION",
        category: "Tennis",
        categoryCode: "tennis",
        price: 5200000,
        originalPrice: 6000000,
        rating: 4.8,
        reviews: 42,
        image: "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?q=80&w=600&auto=format&fit=crop",
        badge: "Limited",
        badgeColor: "amber",
        description: "Vợt tennis phiên bản giới hạn chế tác từ sợi Carbon Aero-Grafene siêu nhẹ và cứng cáp. Tối ưu hóa điểm ngọt (Sweet Spot) lớn hơn, giúp nâng cao khả năng kiểm soát bóng xoáy sâu và lực đánh uy lực.",
        specs: [
            { label: "Chất liệu khung", value: "Aero-Grafene Carbon Composite" },
            { label: "Trọng lượng", value: "295g (Chưa căng dây)" },
            { label: "Diện tích mặt vợt", value: "100 sq. inches" },
            { label: "Mật độ dây", value: "16 x 19" }
        ],
        sizes: ["G1", "G2", "G3"],
        colors: ["#000000", "#eab308"], // Đen phối vàng kim
        youtubeId: "WnS9fR4C_gE"
    },
    {
        id: "p6",
        name: "Tạ Tay Cao Cấp APEX HEXA STEEL",
        category: "Gym & Fitness",
        categoryCode: "gym-fitness",
        price: 950000,
        originalPrice: 1200000,
        rating: 4.7,
        reviews: 154,
        image: "https://images.unsplash.com/photo-1638536532686-d610adfc8e5c?q=80&w=600&auto=format&fit=crop",
        badge: "Bền bỉ",
        badgeColor: "amber",
        description: "Tạ tay lục giác đúc thép nguyên khối bọc cao su chống va đập, bảo vệ sàn tập hiệu quả. Tay cầm mạ Chrome sáng bóng với đường khía chéo nhám nhẹ chống trượt, nâng cao tối đa độ bám an toàn kể cả khi ra nhiều mồ hôi.",
        specs: [
            { label: "Cấu tạo", value: "Lõi thép đặc đúc nguyên khối" },
            { label: "Lớp bọc", value: "Cao su Neoprene chống ồn kháng va đập" },
            { label: "Tay cầm", value: "Thép mạ Chrome chống rỉ khía nhám" },
            { label: "Hình dáng", value: "Lục giác chống lăn tự do" }
        ],
        sizes: ["5kg", "10kg", "15kg", "20kg"],
        colors: ["#111827"], // Đen bóng
        youtubeId: "0bS29Q1Xb_g"
    },
    {
        id: "p7",
        name: "Thảm Tập Yoga Định Tuyến APEX ELITE",
        category: "Gym & Fitness",
        categoryCode: "gym-fitness",
        price: 650000,
        originalPrice: 800000,
        rating: 4.8,
        reviews: 67,
        image: "https://images.unsplash.com/photo-1592432678016-e910b452f9a2?q=80&w=600&auto=format&fit=crop",
        badge: "Eco-Friendly",
        badgeColor: "amber",
        description: "Thảm tập chuyên dụng cấu tạo từ chất liệu PU sinh học tự nhiên, hoàn toàn không chứa chất độc hại, thân thiện với làn da. Đường định tuyến khắc laser tinh xảo hỗ trợ người tập căn chỉnh đúng tư thế tập.",
        specs: [
            { label: "Chất liệu", value: "Cao su tự nhiên & PU sinh học cao cấp" },
            { label: "Độ dày", value: "5 mm (Êm ái bảo vệ khớp xương)" },
            { label: "Kích thước", value: "183cm x 68cm" },
            { label: "Chống trượt", value: "Độ bám kép tuyệt đối 2 mặt" }
        ],
        sizes: ["Tiêu Chuẩn"],
        colors: ["#0284c7", "#7c3aed", "#1e293b"], // Xanh dương, tím, đen
        youtubeId: "WnS9fR4C_gE"
    },
    {
        id: "p8",
        name: "Đai Lưng Tập Gym Cường Lực APEX LEATHER",
        category: "Gym & Fitness",
        categoryCode: "gym-fitness",
        price: 1250000,
        originalPrice: 1500000,
        rating: 4.9,
        reviews: 38,
        image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop",
        badge: "Power",
        badgeColor: "orange",
        description: "Đai hỗ trợ cột sống nâng tạ nặng được làm hoàn toàn bằng da bò thuộc 4 lớp siêu dày và bền bỉ. Khóa chốt đúp bằng thép không gỉ chắc chắn giúp duy trì áp suất khoang bụng ổn định cao khi squats, deadlifts nặng.",
        specs: [
            { label: "Chất liệu đai", value: "100% Da bò thuộc 4 lớp" },
            { label: "Độ dày đai", value: "10 mm" },
            { label: "Mặt khóa", value: "Thép không gỉ chốt đúp đai lăn" },
            { label: "Bảo vệ", value: "Hỗ trợ vùng thắt lưng tối ưu lực đẩy cột sống" }
        ],
        sizes: ["M (70-85cm)", "L (85-100cm)"],
        colors: ["#000000", "#78350f"], // Đen, nâu da bò
        youtubeId: "0bS29Q1Xb_g"
    }
];

// Danh sách các video thể thao cinematic chất lượng cao
const VIDEOS_DB = [
    {
        id: "v1",
        title: "Bứt Phá Giới Hạn - APEX RUNNING 2026",
        category: "Chạy Bộ",
        duration: "02:15",
        youtubeId: "W4y8fK1oM_c",
        thumbnail: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?q=80&w=600&auto=format&fit=crop",
        description: "Hành trình bứt phá giới hạn thể lực cùng dòng giày carbon chuyên nghiệp của APEX. Clip ghi lại những khoảnh khắc bùng nổ, những giọt mồ hôi và vinh quang trên đường đua điền kinh."
    },
    {
        id: "v2",
        title: "Cú Dunk Huyền Thoại - APEX BASKETBALL HIGHLIGHT",
        category: "Bóng Rổ",
        duration: "03:42",
        youtubeId: "T9_VvEa98Dk",
        thumbnail: "https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=600&auto=format&fit=crop",
        description: "Những pha úp rổ (Dunk) ngoạn mục và các màn qua người điêu luyện từ các vận động viên sử dụng dòng sản phẩm giày Dunk Force thế hệ mới. Đỉnh cao kỹ thuật bóng rổ nhà nghề."
    },
    {
        id: "v3",
        title: "Kỹ Thuật Giao Bóng Xoáy Uy Lực - TENNIS MASTERCLASS",
        category: "Tennis",
        duration: "04:05",
        youtubeId: "WnS9fR4C_gE",
        thumbnail: "https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?q=80&w=600&auto=format&fit=crop",
        description: "Video hướng dẫn chi tiết kỹ năng giao bóng xoáy cắt hiểm hóc từ huấn luyện viên chuyên nghiệp thuộc học viện APEX ACADEMY. Khai thác sức mạnh vượt trội của dòng vợt Aero Gold."
    }
];

/* ==========================================================================
   2. HỆ THỐNG QUẢN LÝ TRẠNG THÁI ỨNG DỤNG (STATE MANAGEMENT)
   ========================================================================== */

let APP_STATE = {
    currentUser: null,
    cart: [],
    bookmarks: [],
    viewHistory: [],
    purchaseHistory: [],
    activeCategory: "all"
};

// Khởi động lưu trữ cục bộ (Local Storage System)
function saveStateToLocalStorage() {
    localStorage.setItem("APEX_APP_STATE", JSON.stringify(APP_STATE));
}

function loadStateFromLocalStorage() {
    const saved = localStorage.getItem("APEX_APP_STATE");
    if (saved) {
        try {
            APP_STATE = JSON.parse(saved);
            
            // Đảm bảo các mảng rỗng không bị undefined
            if (!APP_STATE.cart) APP_STATE.cart = [];
            if (!APP_STATE.bookmarks) APP_STATE.bookmarks = [];
            if (!APP_STATE.viewHistory) APP_STATE.viewHistory = [];
            if (!APP_STATE.purchaseHistory) APP_STATE.purchaseHistory = [];

            // Đồng bộ hình ảnh từ cơ sở dữ liệu mới để tránh dùng hình ảnh cũ trong local storage
            APP_STATE.cart.forEach(item => {
                const dbProd = PRODUCTS_DB.find(p => p.id === item.product.id);
                if (dbProd) {
                    item.product = dbProd;
                }
            });
            APP_STATE.viewHistory.forEach(item => {
                const dbProd = PRODUCTS_DB.find(p => p.id === item.id);
                if (dbProd) {
                    item.image = dbProd.image;
                }
            });
        } catch (e) {
            console.error("Lỗi parse dữ liệu từ LocalStorage", e);
        }
    } else {
        // Mock sẵn trạng thái ban đầu của Sinh viên Nguyễn Bình Dương để ứng dụng sinh động
        APP_STATE.currentUser = {
            username: "binhduong",
            fullname: "Nguyễn Bình Dương",
            email: "24DCNT0012@student.fit.edu",
            class: "14A-CNTT"
        };
        
        // Thêm mẫu 1 sản phẩm vào giỏ hàng làm demo
        APP_STATE.cart = [
            {
                product: PRODUCTS_DB[0], // Giày Pro
                size: 42,
                color: "#ff6b2b",
                quantity: 1
            }
        ];

        // Mock mẫu Lịch sử mua hàng ban đầu của sinh viên
        APP_STATE.purchaseHistory = [
            {
                orderId: "APEX-839218",
                date: "20/05/2026 14:35",
                fullname: "Nguyễn Bình Dương",
                phone: "0374751820",
                address: "123 phường Việt Yên, tỉnh Bắc Ninh",
                items: [
                    { name: "Áo Đấu CLB APEX PRO Jersey 2026", price: 850000, qty: 1, size: "L", color: "#1e3a8a" }
                ],
                total: 850000,
                status: "Đã giao hàng"
            }
        ];

        // Mock Bookmarks ban đầu
        APP_STATE.bookmarks = ["p1", "p4"];
        
        // Mock Lịch sử xem ban đầu
        APP_STATE.viewHistory = [
            { id: "p1", name: "Giày Chạy Bộ APEX SPEED PRO Carbon", price: 4850000, image: PRODUCTS_DB[0].image, viewedAt: "23/05/2026 23:45" },
            { id: "p4", name: "Giày Bóng Rổ APEX DUNK FORCE II", price: 3650000, image: PRODUCTS_DB[3].image, viewedAt: "23/05/2026 23:58" }
        ];

        saveStateToLocalStorage();
    }
}

/* ==========================================================================
   3. CÁC BIỂU DIỄN GIAO DIỆN (UI RENDERERS & HELPERS)
   ========================================================================== */

// Định dạng tiền tệ VND
function formatVND(amount) {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
}

// Khởi tạo các biểu tượng Lucide
function refreshLucideIcons() {
    lucide.createIcons();
}

// Báo cáo thông báo dạng Toast mượt mà
function showToast(message, duration = 3000) {
    const toast = document.getElementById("toast");
    const toastMsg = document.getElementById("toast-message");
    
    toastMsg.textContent = message;
    toast.classList.remove("hidden");
    
    // Clear timeout cũ nếu có
    if (window.toastTimeout) clearTimeout(window.toastTimeout);
    
    window.toastTimeout = setTimeout(() => {
        toast.classList.add("hidden");
    }, duration);
}

// Đồng bộ hóa chỉ số số lượng trên Header badge
function updateHeaderBadges() {
    // Tính tổng số lượng hàng trong giỏ
    const totalCartQty = APP_STATE.cart.reduce((total, item) => total + item.quantity, 0);
    document.getElementById("cart-count").textContent = totalCartQty;
    const mobileCartCount = document.getElementById("mobile-cart-count");
    if (mobileCartCount) mobileCartCount.textContent = totalCartQty;
    
    // Cập nhật số lượng Bookmark
    const bookmarkQty = APP_STATE.bookmarks.length;
    document.getElementById("bookmark-count").textContent = bookmarkQty;
    const tabBkCount = document.getElementById("tab-bookmark-count");
    if (tabBkCount) tabBkCount.textContent = bookmarkQty;
    const mobileBkCount = document.getElementById("mobile-bookmark-count");
    if (mobileBkCount) mobileBkCount.textContent = bookmarkQty;

    // Cập nhật số lượng Lịch sử xem
    const viewQty = APP_STATE.viewHistory.length;
    const tabViewCount = document.getElementById("tab-view-count");
    if (tabViewCount) tabViewCount.textContent = viewQty;

    // Cập nhật số lượng Đơn mua
    const purchaseQty = APP_STATE.purchaseHistory.length;
    const tabPurchaseCount = document.getElementById("tab-purchase-count");
    if (tabPurchaseCount) tabPurchaseCount.textContent = purchaseQty;
}

// Hiển thị trạng thái đăng nhập trên thanh điều hướng
function updateNavbarUserUI() {
    const loginBtn = document.getElementById("navbar-login-btn");
    const userBadge = document.getElementById("user-profile-badge");
    const usernameDisplay = document.getElementById("username-display");
    const userAvatar = document.getElementById("user-avatar-display");

    if (APP_STATE.currentUser) {
        loginBtn.classList.add("hidden");
        userBadge.classList.remove("hidden");
        usernameDisplay.textContent = APP_STATE.currentUser.fullname;
        
        // Tạo avatar từ tên viết tắt chữ cái đầu
        const initials = APP_STATE.currentUser.fullname
            .split(" ")
            .map(n => n[0])
            .slice(-2)
            .join("")
            .toUpperCase();
        userAvatar.textContent = initials;
    } else {
        loginBtn.classList.remove("hidden");
        userBadge.classList.add("hidden");
    }
}

// Injected danh sách sản phẩm thể thao vào Carousel track
function renderProductCarousel(products = PRODUCTS_DB) {
    const track = document.getElementById("product-carousel-track");
    track.innerHTML = "";
    
    if (products.length === 0) {
        track.innerHTML = `
            <div class="empty-state" style="width: 100%; grid-column: 1/-1; padding: 40px 0;">
                <i data-lucide="package-x" class="empty-icon"></i>
                <p>Không tìm thấy sản phẩm nào phù hợp!</p>
            </div>
        `;
        refreshLucideIcons();
        return;
    }
    
    products.forEach(product => {
        const isBookmarked = APP_STATE.bookmarks.includes(product.id);
        const cardHTML = `
            <div class="product-card" data-id="${product.id}">
                <div class="card-media-wrapper" onclick="openProductDetail('${product.id}')">
                    <img src="${product.image}" alt="${product.name}" class="product-card-img" loading="lazy">
                    ${product.badge ? `<span class="card-badge card-badge-${product.badgeColor}">${product.badge}</span>` : ""}
                    <button class="card-bookmark-btn ${isBookmarked ? 'active' : ''}" 
                            onclick="event.stopPropagation(); toggleBookmarkProduct('${product.id}')" 
                            title="${isBookmarked ? 'Bỏ yêu thích' : 'Thêm vào yêu thích'}">
                        <i data-lucide="heart"></i>
                    </button>
                </div>
                <div class="card-content">
                    <span class="card-category">${product.category}</span>
                    <h3 class="card-title" onclick="openProductDetail('${product.id}')" title="${product.name}">${product.name}</h3>
                    
                    <div class="card-rating">
                        ${renderStars(product.rating)}
                        <span class="rating-count">(${product.reviews})</span>
                    </div>
                    
                    <div class="card-footer">
                        <span class="card-price">${formatVND(product.price)}</span>
                        <button class="card-buy-btn" onclick="event.stopPropagation(); quickAddProduct('${product.id}')" title="Mua nhanh (Mặc định cỡ & màu)">
                            <i data-lucide="plus"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
        track.insertAdjacentHTML("beforeend", cardHTML);
    });
    
    refreshLucideIcons();
}

// In ngôi sao đánh giá
function renderStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 !== 0;
    let starsHTML = "";
    
    for (let i = 0; i < 5; i++) {
        if (i < fullStars) {
            starsHTML += `<i data-lucide="star" class="rating-star"></i>`;
        } else if (i === fullStars && hasHalf) {
            starsHTML += `<i data-lucide="star-half" class="rating-star"></i>`;
        } else {
            starsHTML += `<i data-lucide="star" class="rating-star" style="fill: none; color: var(--color-text-muted);"></i>`;
        }
    }
    return starsHTML;
}

// Injected danh sách video cinematic
function renderVideoGrid() {
    const grid = document.getElementById("video-playlist-grid");
    grid.innerHTML = "";
    
    VIDEOS_DB.forEach(video => {
        const videoHTML = `
            <div class="video-card">
                <div class="video-thumbnail-wrap" onclick="playCinematicVideo('${video.youtubeId}', '${video.title}', '${video.description}')">
                    <img src="${video.thumbnail}" alt="${video.title}" class="video-thumbnail" loading="lazy">
                    <div class="video-card-overlay">
                        <div class="video-play-icon">
                            <i data-lucide="play"></i>
                        </div>
                    </div>
                    <span class="video-duration">${video.duration}</span>
                </div>
                <div class="video-info">
                    <span class="video-category">${video.category}</span>
                    <h3 class="video-title" onclick="playCinematicVideo('${video.youtubeId}', '${video.title}', '${video.description}')">${video.title}</h3>
                    <p class="video-desc">${video.description}</p>
                </div>
            </div>
        `;
        grid.insertAdjacentHTML("beforeend", videoHTML);
    });
    
    refreshLucideIcons();
}

/* ==========================================================================
   4. CHỨC NĂNG TÌM KIẾM VÀ BỘ LỌC THỂ LOẠI (SEARCH & CATEGORIES FILTER)
   ========================================================================== */

// Bộ lọc nâng cao kết hợp cả Danh mục & Tìm kiếm cùng lúc
function filterAndSearchProducts() {
    const searchVal = document.getElementById("search-input").value.trim().toLowerCase();
    const activeCat = APP_STATE.activeCategory;
    
    let filtered = PRODUCTS_DB;
    
    // 1. Lọc theo danh mục
    if (activeCat !== "all") {
        filtered = filtered.filter(p => p.categoryCode === activeCat);
    }
    
    // 2. Lọc theo từ khóa tìm kiếm (tên sản phẩm hoặc thể loại)
    if (searchVal !== "") {
        filtered = filtered.filter(p => 
            p.name.toLowerCase().includes(searchVal) || 
            p.category.toLowerCase().includes(searchVal) ||
            p.description.toLowerCase().includes(searchVal)
        );
    }
    
    renderProductCarousel(filtered);
}

// Thiết lập sự kiện lắng nghe bộ lọc & tìm kiếm
function setupFiltersAndSearch() {
    const categoryButtons = document.querySelectorAll("#category-filter-container .filter-pill");
    const searchInput = document.getElementById("search-input");
    const mobileSearchInput = document.getElementById("mobile-search-input");
    const clearSearchBtn = document.getElementById("clear-search");

    // Lọc theo nút bấm danh mục
    categoryButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            categoryButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            APP_STATE.activeCategory = btn.getAttribute("data-category");
            filterAndSearchProducts();
            
            // Tự động cuộn mượt đến cửa hàng khi lọc ở mobile
            document.getElementById("store-section").scrollIntoView({ behavior: "smooth" });
        });
    });

    // Tìm kiếm thời gian thực (Live Search) trên Desktop
    searchInput.addEventListener("input", () => {
        const val = searchInput.value.trim();
        if (val !== "") {
            clearSearchBtn.classList.remove("hidden");
        } else {
            clearSearchBtn.classList.add("hidden");
        }
        filterAndSearchProducts();
    });

    // Đồng bộ ô tìm kiếm Mobile với Desktop
    mobileSearchInput.addEventListener("input", () => {
        searchInput.value = mobileSearchInput.value;
        if (searchInput.value.trim() !== "") {
            clearSearchBtn.classList.remove("hidden");
        } else {
            clearSearchBtn.classList.add("hidden");
        }
        filterAndSearchProducts();
    });

    // Xóa nhanh nội dung tìm kiếm
    clearSearchBtn.addEventListener("click", () => {
        searchInput.value = "";
        mobileSearchInput.value = "";
        clearSearchBtn.classList.add("hidden");
        filterAndSearchProducts();
        searchInput.focus();
    });
}

/* ==========================================================================
   5. ĐIỀU HƯỚNG CAROUSEL NGANG MƯỢT MÀ (SLIDE CONTROLS)
   ========================================================================== */
function setupCarouselNavigation() {
    const viewport = document.getElementById("carousel-viewport-container");
    const prevBtn = document.getElementById("carousel-prev-btn");
    const nextBtn = document.getElementById("carousel-next-btn");
    
    if (!viewport || !prevBtn || !nextBtn) return;
    
    // Mỗi lần click trượt qua khoảng cách bằng 1 card + khoảng cách gap (290px + 24px = 314px)
    const slideWidth = 314;
    
    nextBtn.addEventListener("click", () => {
        viewport.scrollBy({
            left: slideWidth * 2, // Cuộn 2 sản phẩm
            behavior: "smooth"
        });
    });
    
    prevBtn.addEventListener("click", () => {
        viewport.scrollBy({
            left: -slideWidth * 2,
            behavior: "smooth"
        });
    });
}

/* ==========================================================================
   6. CHI TIẾT SẢN PHẨM TRỰC QUAN (PRODUCT DETAIL DRAWER)
   ========================================================================== */

function openProductDetail(productId) {
    const product = PRODUCTS_DB.find(p => p.id === productId);
    if (!product) return;
    
    // Thêm vào lịch sử xem
    addToViewHistory(product);
    
    const container = document.getElementById("dynamic-detail-content");
    
    // Tạo cấu trúc giao diện trang chi tiết
    container.innerHTML = `
        <div class="detail-grid">
            <!-- Cột hình ảnh sản phẩm -->
            <div class="detail-gallery-column">
                <div class="detail-main-img-wrap glassmorphism">
                    <img src="${product.image}" alt="${product.name}" id="product-detail-main-image" class="detail-main-img">
                </div>
                <div class="detail-thumb-grid">
                    <div class="detail-thumb active" onclick="changeDetailThumb(this, '${product.image}')">
                        <img src="${product.image}" alt="${product.name}">
                    </div>
                    <div class="detail-thumb" onclick="changeDetailThumb(this, 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?q=80&w=600&auto=format&fit=crop')">
                        <img src="https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?q=80&w=600&auto=format&fit=crop" alt="Sports scene">
                    </div>
                    <div class="detail-thumb" onclick="changeDetailThumb(this, 'https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=600&auto=format&fit=crop')">
                        <img src="https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=600&auto=format&fit=crop" alt="Workout training">
                    </div>
                    <div class="detail-thumb" onclick="changeDetailThumb(this, '${product.image}')">
                        <img src="${product.image}" alt="${product.name}">
                    </div>
                </div>
            </div>
            
            <!-- Cột thông tin chi tiết -->
            <div class="detail-info-column">
                <div class="detail-tag-row">
                    <span class="detail-tag detail-tag-orange glassmorphism text-orange">${product.category}</span>
                    ${product.badge ? `<span class="detail-tag detail-tag-amber text-amber glassmorphism">${product.badge}</span>` : ""}
                </div>
                
                <h2 class="detail-title gradient-text">${product.name}</h2>
                
                <div class="card-rating">
                    ${renderStars(product.rating)}
                    <span class="rating-count">(${product.reviews} đánh giá từ các vận động viên)</span>
                </div>
                
                <div class="detail-price-row">
                    <span class="detail-price">${formatVND(product.price)}</span>
                    <span class="detail-status"><i data-lucide="check" style="width: 14px; height: 14px; display: inline; vertical-align: middle;"></i> CÒN HÀNG TRÊN TOÀN QUỐC</span>
                </div>
                
                <p class="detail-desc">${product.description}</p>
                
                <!-- Bảng thông số kỹ thuật -->
                <div class="detail-spec-list">
                    <h4 class="option-title mb-2"><i data-lucide="cpu" style="width: 14px; height: 14px; display: inline;"></i> Thông Số Kỹ Thuật Chuyên Sâu</h4>
                    ${product.specs.map(spec => `
                        <div class="detail-spec-item">
                            <span class="detail-spec-name">${spec.label}:</span>
                            <span class="detail-spec-value">${spec.value}</span>
                        </div>
                    `).join("")}
                </div>
                
                <!-- Chọn size giày/đồ -->
                <div class="option-selector-wrap">
                    <span class="option-title">Chọn Kích Cỡ:</span>
                    <div class="size-options-grid" id="detail-size-options">
                        ${product.sizes.map((size, idx) => `
                            <button class="size-btn ${idx === 0 ? 'active' : ''}" onclick="selectDetailSize(this)">${size}</button>
                        `).join("")}
                    </div>
                </div>

                <!-- Chọn màu sắc -->
                <div class="option-selector-wrap">
                    <span class="option-title">Chọn Màu Sắc Thể Thao:</span>
                    <div class="color-options-grid" id="detail-color-options">
                        ${product.colors.map((color, idx) => `
                            <button class="color-dot ${idx === 0 ? 'active' : ''}" 
                                    style="background-color: ${color};" 
                                    onclick="selectDetailColor(this)"
                                    data-color="${color}">
                            </button>
                        `).join("")}
                    </div>
                </div>
                
                <!-- Nút thao tác chính -->
                <div class="detail-actions-row">
                    <button class="btn btn-primary btn-lg flex-1" onclick="addCurrentDetailToCart('${product.id}')">
                        <i data-lucide="shopping-cart"></i> THÊM VÀO GIỎ HÀNG
                    </button>
                    
                    <button class="btn btn-secondary btn-lg" onclick="playCinematicVideo('${product.youtubeId}', '${product.name}', 'Video đánh giá và giới thiệu sản phẩm trực quan.')">
                        <i data-lucide="youtube"></i> REVIEW VIDEO
                    </button>
                </div>
            </div>
        </div>
    `;
    
    refreshLucideIcons();
    
    // Hiển thị Panel
    document.getElementById("product-detail-drawer").classList.remove("hidden");
    document.body.style.overflow = "hidden"; // Ngăn cuộn trang chính
}

// Thay đổi hình ảnh chính khi bấm thumb
function changeDetailThumb(element, newSrc) {
    document.querySelectorAll(".detail-thumb").forEach(t => t.classList.remove("active"));
    element.classList.add("active");
    document.getElementById("product-detail-main-image").src = newSrc;
}

// Chọn kích cỡ
function selectDetailSize(button) {
    document.querySelectorAll("#detail-size-options .size-btn").forEach(b => b.classList.remove("active"));
    button.classList.add("active");
}

// Chọn màu sắc
function selectDetailColor(button) {
    document.querySelectorAll("#detail-color-options .color-dot").forEach(b => b.classList.remove("active"));
    button.classList.add("active");
}

// Đóng trang chi tiết
function closeProductDetail() {
    document.getElementById("product-detail-drawer").classList.add("hidden");
    document.body.style.overflow = ""; // Cho phép cuộn lại
}

/* ==========================================================================
   7. TRÌNH PHÁT VIDEO CINEMATIC CHUYÊN NGHIỆP (CINEMATIC VIDEO PLAYER)
   ========================================================================== */
function playCinematicVideo(youtubeId, title, description) {
    const modal = document.getElementById("video-player-modal");
    const iframe = document.getElementById("youtube-player-iframe");
    const titleText = document.getElementById("video-modal-title");
    const descText = document.getElementById("video-modal-desc");
    
    // Tạo link embed Youtube tự động chạy mượt
    iframe.src = `https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1`;
    titleText.textContent = title;
    descText.textContent = description;
    
    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
}

function closeCinematicVideo() {
    const modal = document.getElementById("video-player-modal");
    const iframe = document.getElementById("youtube-player-iframe");
    
    // Reset src để video dừng hẳn khi đóng modal
    iframe.src = "";
    
    modal.classList.add("hidden");
    document.body.style.overflow = "";
}

/* ==========================================================================
   8. HỆ THỐNG GIỎ HÀNG VÀ THANH TOÁN MÔ PHỎNG (CART & CHECKOUT PROCESS)
   ========================================================================== */

// Thêm nhanh vào giỏ từ card (Mặc định size/màu đầu tiên)
function quickAddProduct(productId) {
    const product = PRODUCTS_DB.find(p => p.id === productId);
    if (!product) return;
    
    const defaultSize = product.sizes[0];
    const defaultColor = product.colors[0];
    
    addProductToCartData(product, defaultSize, defaultColor, 1);
}

// Thêm vào giỏ hàng từ trang chi tiết
function addCurrentDetailToCart(productId) {
    const product = PRODUCTS_DB.find(p => p.id === productId);
    if (!product) return;
    
    // Lấy size đang chọn
    const activeSizeBtn = document.querySelector("#detail-size-options .size-btn.active");
    const sizeVal = activeSizeBtn ? activeSizeBtn.textContent : product.sizes[0];
    
    // Lấy màu đang chọn
    const activeColorBtn = document.querySelector("#detail-color-options .color-dot.active");
    const colorVal = activeColorBtn ? activeColorBtn.getAttribute("data-color") : product.colors[0];
    
    addProductToCartData(product, sizeVal, colorVal, 1);
    closeProductDetail();
}

// Xử lý lưu trữ giỏ hàng
function addProductToCartData(product, size, color, quantity = 1) {
    // Kiểm tra xem sản phẩm cùng size, màu đã có chưa
    const existingIndex = APP_STATE.cart.findIndex(item => 
        item.product.id === product.id && 
        item.size == size && 
        item.color === color
    );
    
    if (existingIndex > -1) {
        APP_STATE.cart[existingIndex].quantity += quantity;
    } else {
        APP_STATE.cart.push({
            product: product,
            size: size,
            color: color,
            quantity: quantity
        });
    }
    
    saveStateToLocalStorage();
    updateHeaderBadges();
    renderCartItems();
    showToast(`Đã thêm ${product.name} (Size: ${size}) vào giỏ hàng!`);
}

// Xóa sản phẩm khỏi giỏ hàng
function removeCartItem(productId, size, color) {
    APP_STATE.cart = APP_STATE.cart.filter(item => 
        !(item.product.id === productId && item.size == size && item.color === color)
    );
    
    saveStateToLocalStorage();
    updateHeaderBadges();
    renderCartItems();
    showToast("Đã xóa sản phẩm khỏi giỏ hàng!");
}

// Tăng giảm số lượng sản phẩm giỏ hàng
function changeCartItemQty(productId, size, color, delta) {
    const item = APP_STATE.cart.find(item => 
        item.product.id === productId && item.size == size && item.color === color
    );
    
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeCartItem(productId, size, color);
            return;
        }
        
        saveStateToLocalStorage();
        updateHeaderBadges();
        renderCartItems();
    }
}

// Render giỏ hàng trong Drawer
function renderCartItems() {
    const container = document.getElementById("cart-items-container");
    const totalQtySpan = document.getElementById("cart-total-qty");
    const totalPriceSpan = document.getElementById("cart-total-price");
    
    container.innerHTML = "";
    
    if (APP_STATE.cart.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i data-lucide="shopping-cart" class="empty-icon"></i>
                <p>Giỏ hàng của bạn đang trống!</p>
                <button class="btn btn-primary btn-sm close-drawers-action" onclick="closeAllDrawers()">MUA NGAY</button>
            </div>
        `;
        totalQtySpan.textContent = "0";
        totalPriceSpan.textContent = "0đ";
        refreshLucideIcons();
        return;
    }
    
    let totalQty = 0;
    let totalPrice = 0;
    
    APP_STATE.cart.forEach(item => {
        const itemSubtotal = item.product.price * item.quantity;
        totalQty += item.quantity;
        totalPrice += itemSubtotal;
        
        // Tạo HTML cho mỗi sản phẩm
        const itemHTML = `
            <div class="cart-item">
                <div class="cart-item-img-wrap">
                    <img src="${item.product.image}" alt="${item.product.name}" class="cart-item-img">
                </div>
                <div class="cart-item-info">
                    <div>
                        <h4 class="cart-item-title">${item.product.name}</h4>
                        <div class="cart-item-meta">Size: ${item.size} | Màu: <span style="display:inline-block; width:10px; height:10px; border-radius:50%; background-color:${item.color}; vertical-align:middle;"></span></div>
                    </div>
                    
                    <div class="cart-item-controls">
                        <span class="cart-item-price">${formatVND(item.product.price)}</span>
                        
                        <div class="qty-counter">
                            <button class="qty-btn" onclick="changeCartItemQty('${item.product.id}', '${item.size}', '${item.color}', -1)">
                                <i data-lucide="minus"></i>
                            </button>
                            <span class="qty-value">${item.quantity}</span>
                            <button class="qty-btn" onclick="changeCartItemQty('${item.product.id}', '${item.size}', '${item.color}', 1)">
                                <i data-lucide="plus"></i>
                            </button>
                        </div>
                        
                        <button class="cart-item-remove" onclick="removeCartItem('${item.product.id}', '${item.size}', '${item.color}')" title="Xóa">
                            <i data-lucide="trash-2"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
        container.insertAdjacentHTML("beforeend", itemHTML);
    });
    
    totalQtySpan.textContent = totalQty;
    totalPriceSpan.textContent = formatVND(totalPrice);
    
    refreshLucideIcons();
}

// Bắt đầu bước Thanh toán
function proceedToCheckout() {
    if (APP_STATE.cart.length === 0) {
        showToast("Giỏ hàng rỗng, không thể tiến hành thanh toán!");
        return;
    }
    
    // Tính tổng tiền thanh toán
    const totalPrice = APP_STATE.cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);
    document.getElementById("checkout-total-price").textContent = formatVND(totalPrice);
    
    // Tự điền thông tin sinh viên Nguyễn Bình Dương nếu đang đăng nhập để trải nghiệm tốt nhất
    if (APP_STATE.currentUser) {
        document.getElementById("checkout-fullname").value = APP_STATE.currentUser.fullname;
        document.getElementById("checkout-fullname").readOnly = false;
    }
    
    // Chuyển màn hình giỏ sang màn hình điền Form thanh toán
    document.getElementById("cart-stage-view").classList.add("hidden");
    document.getElementById("checkout-stage-view").classList.remove("hidden");
}

// Quay lại giỏ hàng
function backToCartStage() {
    document.getElementById("cart-stage-view").classList.remove("hidden");
    document.getElementById("checkout-stage-view").classList.add("hidden");
}

// Xác nhận Hoàn thành đơn hàng
function completeOrderCheckout(event) {
    event.preventDefault();
    
    const form = document.getElementById("checkout-form");
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    
    const fullname = document.getElementById("checkout-fullname").value.trim();
    const phone = document.getElementById("checkout-phone").value.trim();
    const address = document.getElementById("checkout-address").value.trim();
    
    // Tạo đơn hàng mới
    const orderId = "APEX-" + Math.floor(100000 + Math.random() * 900000);
    const orderDate = new Date().toLocaleString("vi-VN");
    const cartTotalPrice = APP_STATE.cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);
    
    const orderItems = APP_STATE.cart.map(item => ({
        name: item.product.name,
        price: item.product.price,
        qty: item.quantity,
        size: item.size,
        color: item.color
    }));
    
    const newOrder = {
        orderId: orderId,
        date: orderDate,
        fullname: fullname,
        phone: phone,
        address: address,
        items: orderItems,
        total: cartTotalPrice,
        status: "Đang chuẩn bị hàng"
    };
    
    // Lưu vào Lịch sử mua hàng
    APP_STATE.purchaseHistory.unshift(newOrder);
    
    // Xóa sạch giỏ hàng
    APP_STATE.cart = [];
    
    saveStateToLocalStorage();
    updateHeaderBadges();
    
    // Cập nhật giao diện Đơn hàng thành công
    document.getElementById("success-order-id").textContent = `#${orderId}`;
    document.getElementById("success-customer-name").textContent = fullname;
    document.getElementById("success-total-paid").textContent = formatVND(cartTotalPrice);
    
    // Chuyển sang màn hình chúc mừng đơn hàng thành công
    document.getElementById("checkout-stage-view").classList.add("hidden");
    document.getElementById("checkout-success-view").classList.remove("hidden");
    
    // Tạo hiệu ứng rơi hoa giấy ăn mừng (Confetti)
    triggerSuccessConfetti();
    
    // Làm mới danh sách mua hàng trong tab
    renderPurchaseHistory();
}

// Hiệu ứng ăn mừng rụng giấy bay (Pure CSS/JS Confetti)
function triggerSuccessConfetti() {
    const container = document.getElementById("confetti-effect");
    container.innerHTML = "";
    
    const colors = ["#ff6b2b", "#eab308", "#10b981", "#3b82f6", "#f43f5e"];
    
    for (let i = 0; i < 50; i++) {
        const piece = document.createElement("div");
        piece.style.position = "absolute";
        piece.style.width = Math.random() * 8 + 4 + "px";
        piece.style.height = Math.random() * 12 + 6 + "px";
        piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        piece.style.left = Math.random() * 100 + "%";
        piece.style.top = "-20px";
        piece.style.borderRadius = "2px";
        piece.style.transform = `rotate(${Math.random() * 360}deg)`;
        
        // CSS Animation ngẫu nhiên
        const animDuration = Math.random() * 2 + 1.5;
        const animDelay = Math.random() * 0.5;
        piece.style.animation = `fallDown ${animDuration}s linear ${animDelay}s forwards`;
        
        container.appendChild(piece);
    }
    
    // Tiêm stylesheet động cho Confetti bay
    if (!document.getElementById("confetti-style")) {
        const style = document.createElement("style");
        style.id = "confetti-style";
        style.innerHTML = `
            @keyframes fallDown {
                0% { top: -20px; transform: rotate(0deg) translateX(0); }
                50% { transform: rotate(180deg) translateX(20px); }
                100% { top: 100%; transform: rotate(360deg) translateX(-20px); }
            }
        `;
        document.head.appendChild(style);
    }
}

// Reset Checkout và đóng giỏ hàng khi hoàn tất
function resetCheckoutAfterSuccess() {
    document.getElementById("checkout-success-view").classList.add("hidden");
    document.getElementById("cart-stage-view").classList.remove("hidden");
    closeAllDrawers();
    renderCartItems();
}

/* ==========================================================================
   9. BOOKMARK THỂ THAO & LỊCH SỬ HOẠT ĐỘNG (BOOKMARKS & ACTIVITY HISTORY)
   ========================================================================== */

// Thêm/Xóa sản phẩm khỏi Bookmarks
function toggleBookmarkProduct(productId) {
    const index = APP_STATE.bookmarks.indexOf(productId);
    const product = PRODUCTS_DB.find(p => p.id === productId);
    
    if (index > -1) {
        APP_STATE.bookmarks.splice(index, 1);
        showToast(`Đã bỏ yêu thích ${product.name}`);
    } else {
        APP_STATE.bookmarks.push(productId);
        showToast(`Đã lưu yêu thích ${product.name}!`);
    }
    
    saveStateToLocalStorage();
    updateHeaderBadges();
    renderProductCarousel(); // Cập nhật lại màu tim trên các thẻ
    renderBookmarksList();
}

// Render Tab sản phẩm Yêu thích
function renderBookmarksList() {
    const listContainer = document.getElementById("activity-bookmarks-list");
    listContainer.innerHTML = "";
    
    if (APP_STATE.bookmarks.length === 0) {
        listContainer.innerHTML = `
            <div class="empty-state">
                <i data-lucide="heart-off" class="empty-icon"></i>
                <p>Bạn chưa thêm sản phẩm yêu thích nào!</p>
            </div>
        `;
        refreshLucideIcons();
        return;
    }
    
    APP_STATE.bookmarks.forEach(prodId => {
        const prod = PRODUCTS_DB.find(p => p.id === prodId);
        if (!prod) return;
        
        const itemHTML = `
            <div class="activity-item-card" onclick="closeAllDrawers(); openProductDetail('${prod.id}')" style="cursor:pointer;">
                <div class="activity-item-img-wrap">
                    <img src="${prod.image}" alt="${prod.name}" class="activity-item-img">
                </div>
                <div class="activity-item-info">
                    <h4 class="activity-item-title">${prod.name}</h4>
                    <span class="activity-item-price">${formatVND(prod.price)}</span>
                </div>
                <button class="action-btn activity-item-action" onclick="event.stopPropagation(); toggleBookmarkProduct('${prod.id}')" title="Xóa khỏi Yêu thích">
                    <i data-lucide="heart-off" style="width: 14px; height: 14px; color: var(--color-danger);"></i>
                </button>
            </div>
        `;
        listContainer.insertAdjacentHTML("beforeend", itemHTML);
    });
    
    refreshLucideIcons();
}

// Thêm vào Lịch sử xem (View History)
function addToViewHistory(product) {
    // Tránh trùng lặp
    APP_STATE.viewHistory = APP_STATE.viewHistory.filter(item => item.id !== product.id);
    
    const now = new Date().toLocaleString("vi-VN");
    APP_STATE.viewHistory.unshift({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        viewedAt: now
    });
    
    // Giới hạn lịch sử xem tối đa 15 sản phẩm gần nhất
    if (APP_STATE.viewHistory.length > 15) {
        APP_STATE.viewHistory.pop();
    }
    
    saveStateToLocalStorage();
    updateHeaderBadges();
    renderViewHistory();
}

// Xóa lịch sử xem
function clearAllViewHistory() {
    APP_STATE.viewHistory = [];
    saveStateToLocalStorage();
    updateHeaderBadges();
    renderViewHistory();
    showToast("Đã xóa toàn bộ lịch sử xem sản phẩm.");
}

// Render Tab Lịch sử xem
function renderViewHistory() {
    const listContainer = document.getElementById("activity-view-list");
    listContainer.innerHTML = "";
    
    if (APP_STATE.viewHistory.length === 0) {
        listContainer.innerHTML = `
            <div class="empty-state">
                <i data-lucide="eye-off" class="empty-icon"></i>
                <p>Lịch sử xem sản phẩm trống!</p>
            </div>
        `;
        refreshLucideIcons();
        return;
    }
    
    APP_STATE.viewHistory.forEach(item => {
        const itemHTML = `
            <div class="activity-item-card" onclick="closeAllDrawers(); openProductDetail('${item.id}')" style="cursor:pointer;">
                <div class="activity-item-img-wrap">
                    <img src="${item.image}" alt="${item.name}" class="activity-item-img">
                </div>
                <div class="activity-item-info">
                    <h4 class="activity-item-title">${item.name}</h4>
                    <span class="activity-item-price">${formatVND(item.price)}</span>
                    <span style="font-size:0.7rem; color:var(--color-text-muted); margin-top:2px;">Xem lúc: ${item.viewedAt}</span>
                </div>
            </div>
        `;
        listContainer.insertAdjacentHTML("beforeend", itemHTML);
    });
    
    refreshLucideIcons();
}

// Render Tab Lịch sử mua hàng (Purchase History)
function renderPurchaseHistory() {
    const listContainer = document.getElementById("activity-purchase-list");
    listContainer.innerHTML = "";
    
    if (APP_STATE.purchaseHistory.length === 0) {
        listContainer.innerHTML = `
            <div class="empty-state">
                <i data-lucide="package" class="empty-icon"></i>
                <p>Lịch sử mua hàng của bạn đang trống!</p>
            </div>
        `;
        refreshLucideIcons();
        return;
    }
    
    APP_STATE.purchaseHistory.forEach(order => {
        const orderHTML = `
            <div class="order-history-card">
                <div class="order-history-header">
                    <span>Đơn: <strong>#${order.orderId}</strong></span>
                    <span style="color:var(--color-text-muted);">${order.date}</span>
                </div>
                <div class="order-history-body">
                    ${order.items.map(item => `
                        <div class="order-history-item-row">
                            <span class="order-history-item-name">${item.name} <span class="order-history-item-qty">x${item.qty}</span></span>
                            <span>Size: ${item.size}</span>
                        </div>
                    `).join("")}
                </div>
                <div class="order-history-footer">
                    <span>Tổng: <strong class="text-orange">${formatVND(order.total)}</strong></span>
                    <span class="receipt-value status-pill" style="${order.status === 'Đã giao hàng' ? 'background:rgba(76,175,80,0.15); color:var(--color-success);' : ''}">${order.status}</span>
                </div>
            </div>
        `;
        listContainer.insertAdjacentHTML("beforeend", orderHTML);
    });
    
    refreshLucideIcons();
}

/* ==========================================================================
   10. ĐĂNG NHẬP / ĐĂNG KÝ XÁC THỰC MƯỢT MÀ (AUTH MODULE)
   ========================================================================== */

function setupAuthLogic() {
    const authModal = document.getElementById("auth-modal");
    const loginForm = document.getElementById("login-form");
    const regForm = document.getElementById("register-form");
    
    const tabLogin = document.getElementById("tab-login-btn");
    const tabReg = document.getElementById("tab-register-btn");

    // Thay đổi tab trong Auth Modal
    tabLogin.addEventListener("click", () => {
        tabLogin.classList.add("active");
        tabReg.classList.remove("active");
        loginForm.classList.remove("hidden");
        regForm.classList.add("hidden");
    });

    tabReg.addEventListener("click", () => {
        tabLogin.classList.remove("active");
        tabReg.classList.add("active");
        loginForm.classList.add("hidden");
        regForm.classList.remove("hidden");
    });

    // Thực hiện Đăng nhập
    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const usernameInput = document.getElementById("login-username").value.trim();
        const pwdInput = document.getElementById("login-password").value.trim();

        if (usernameInput === "binhduong" && pwdInput === "123456") {
            // Đăng nhập thành công với tài khoản sinh viên Nguyễn Bình Dương mặc định
            APP_STATE.currentUser = {
                username: "binhduong",
                fullname: "Nguyễn Bình Dương",
                email: "24DCNT0012@student.fit.edu",
                class: "14A-CNTT"
            };
            
            saveStateToLocalStorage();
            updateNavbarUserUI();
            updateHeaderBadges();
            
            showToast("Đăng nhập thành công! Chào bạn Bình Dương.");
            closeAllDrawers();
        } else {
            // Giả lập đăng nhập tự do cho tài khoản khác
            APP_STATE.currentUser = {
                username: usernameInput,
                fullname: usernameInput.charAt(0).toUpperCase() + usernameInput.slice(1),
                email: `${usernameInput}@gmail.com`,
                class: "14A-CNTT"
            };
            
            saveStateToLocalStorage();
            updateNavbarUserUI();
            updateHeaderBadges();
            
            showToast(`Đăng nhập thành công tài khoản ${usernameInput}!`);
            closeAllDrawers();
        }
    });

    // Thực hiện Đăng ký tài khoản mới
    regForm.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const fullname = document.getElementById("reg-fullname").value.trim();
        const username = document.getElementById("reg-username").value.trim();
        const email = document.getElementById("reg-email").value.trim();
        
        // Giả lập Đăng ký thành công và tự động đăng nhập luôn
        APP_STATE.currentUser = {
            username: username,
            fullname: fullname,
            email: email,
            class: "14A-CNTT"
        };
        
        saveStateToLocalStorage();
        updateNavbarUserUI();
        updateHeaderBadges();
        
        showToast(`Chào mừng ${fullname}! Tài khoản đã đăng ký thành công.`);
        closeAllDrawers();
        
        // Reset form đăng ký
        regForm.reset();
    });

    // Chức năng Đăng xuất
    document.getElementById("btn-logout").addEventListener("click", (e) => {
        e.preventDefault();
        APP_STATE.currentUser = null;
        saveStateToLocalStorage();
        updateNavbarUserUI();
        showToast("Đã đăng xuất khỏi tài khoản.");
        
        // Trả lại các ô thanh toán về mặc định
        document.getElementById("checkout-fullname").value = "";
    });
}

/* ==========================================================================
   11. QUẢN LÝ DỰ KIỆN TOÀN TRANG (GLOBAL DRAWERS & WINDOW EVENTS)
   ========================================================================== */

function closeAllDrawers() {
    // Ẩn các drawers & modals
    document.getElementById("cart-drawer").classList.add("hidden");
    document.getElementById("activity-drawer").classList.add("hidden");
    document.getElementById("product-detail-drawer").classList.add("hidden");
    document.getElementById("auth-modal").classList.add("hidden");
    document.getElementById("video-player-modal").classList.add("hidden");
    
    // Tắt chặn cuộn trang
    document.body.style.overflow = "";
    
    // Ngắt âm thanh youtube player
    document.getElementById("youtube-player-iframe").src = "";
}

function setupGlobalDrawerEvents() {
    // 1. Quản lý Giỏ hàng Drawer
    document.getElementById("cart-trigger").addEventListener("click", () => {
        // Trả về stage giỏ hàng chuẩn
        document.getElementById("cart-stage-view").classList.remove("hidden");
        document.getElementById("checkout-stage-view").classList.add("hidden");
        document.getElementById("checkout-success-view").classList.add("hidden");
        
        renderCartItems();
        document.getElementById("cart-drawer").classList.remove("hidden");
        document.body.style.overflow = "hidden";
    });
    
    document.getElementById("close-cart-btn").addEventListener("click", closeAllDrawers);
    document.getElementById("cart-backdrop").addEventListener("click", closeAllDrawers);
    
    // Các hành động đóng drawers phụ từ bên trong
    document.addEventListener("click", (e) => {
        if (e.target.classList.contains("close-drawers-action")) {
            closeAllDrawers();
        }
    });

    // 2. Quản lý Hoạt động & Tab Lịch sử Drawer
    const openActivityDrawer = () => {
        renderBookmarksList();
        renderPurchaseHistory();
        renderViewHistory();
        document.getElementById("activity-drawer").classList.remove("hidden");
        document.body.style.overflow = "hidden";
    };
    
    document.getElementById("history-trigger").addEventListener("click", openActivityDrawer);
    document.getElementById("bookmarks-trigger").addEventListener("click", openActivityDrawer);
    document.getElementById("btn-open-activity-menu").addEventListener("click", (e) => {
        e.preventDefault();
        openActivityDrawer();
    });

    document.getElementById("close-activity-btn").addEventListener("click", closeAllDrawers);
    document.getElementById("activity-backdrop").addEventListener("click", closeAllDrawers);

    // 3. Quản lý Auth Modal
    document.querySelectorAll(".login-trigger").forEach(el => {
        el.addEventListener("click", () => {
            document.getElementById("auth-modal").classList.remove("hidden");
            document.body.style.overflow = "hidden";
        });
    });
    
    document.getElementById("close-auth-btn").addEventListener("click", closeAllDrawers);
    document.getElementById("auth-backdrop").addEventListener("click", closeAllDrawers);

    // 4. Quản lý Trang chi tiết & Video Player Modals
    document.getElementById("close-detail-btn").addEventListener("click", closeProductDetail);
    document.getElementById("detail-backdrop").addEventListener("click", closeProductDetail);
    
    document.getElementById("close-video-btn").addEventListener("click", closeCinematicVideo);
    document.getElementById("video-backdrop").addEventListener("click", closeCinematicVideo);

    // 5. Thanh toán liên kết sự kiện
    document.getElementById("btn-proceed-checkout").addEventListener("click", proceedToCheckout);
    document.getElementById("btn-back-to-cart").addEventListener("click", backToCartStage);
    
    // Thao tác submit đơn hàng
    document.getElementById("btn-complete-order").addEventListener("click", completeOrderCheckout);
    document.getElementById("btn-success-close").addEventListener("click", resetCheckoutAfterSuccess);

    // Chọn phương thức thanh toán hiển thị thẻ tín dụng ảo
    const payRadios = document.querySelectorAll("input[name='payment-method']");
    payRadios.forEach(radio => {
        radio.addEventListener("change", () => {
            document.querySelectorAll(".payment-method-card").forEach(c => c.classList.remove("active"));
            radio.closest(".payment-method-card").classList.add("active");
            
            const cardFields = document.getElementById("simulated-card-fields");
            if (radio.value === "credit") {
                cardFields.classList.remove("hidden");
            } else {
                cardFields.classList.add("hidden");
            }
        });
    });

    // 6. Xóa lịch sử đã xem
    document.getElementById("clear-view-history-btn").addEventListener("click", clearAllViewHistory);

    // 7. Nhấp chuyển đổi Tab trong Drawer Hoạt động
    const tabButtons = document.querySelectorAll(".activity-tab");
    tabButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            tabButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            const targetPane = btn.getAttribute("data-tab");
            document.querySelectorAll(".tab-pane").forEach(pane => pane.classList.remove("active"));
            document.getElementById(targetPane).classList.add("active");
        });
    });

    // 8. Đăng ký Click Banner Hero CTA
    document.getElementById("hero-cta-buy").addEventListener("click", () => {
        document.getElementById("store-section").scrollIntoView({ behavior: "smooth" });
    });
    
    document.getElementById("hero-cta-play").addEventListener("click", () => {
        playCinematicVideo("W4y8fK1oM_c", "Bứt Phá Giới Hạn - APEX SPEED PRO", "Trải nghiệm dòng sản phẩm giày chạy bộ carbon đỉnh cao đột phá.");
    });
}

// Thiết lập hiệu ứng chuyển động dính (Sticky Header)
function setupStickyHeader() {
    const header = document.querySelector(".main-header");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });
}

// Thiết lập menu hamburger cho điện thoại di động
function setupMobileMenu() {
    const menuBtn = document.getElementById("mobile-menu-btn");
    const mobileNav = document.getElementById("mobile-navigation");
    const links = document.querySelectorAll(".mobile-nav-link");

    menuBtn.addEventListener("click", () => {
        mobileNav.classList.toggle("hidden");
    });

    // Nhấp vào link thì tự đóng menu lại
    links.forEach(l => {
        l.addEventListener("click", () => {
            mobileNav.classList.add("hidden");
        });
    });

    // Các triggers drawer của mobile menu
    document.getElementById("mobile-bookmarks-btn").addEventListener("click", () => {
        mobileNav.classList.add("hidden");
        document.getElementById("bookmarks-trigger").click();
    });

    document.getElementById("mobile-cart-btn").addEventListener("click", () => {
        mobileNav.classList.add("hidden");
        document.getElementById("cart-trigger").click();
    });

    document.getElementById("mobile-history-btn").addEventListener("click", () => {
        mobileNav.classList.add("hidden");
        document.getElementById("history-trigger").click();
    });
}

/* ==========================================================================
   12. HÀM KHỞI CHẠY HỆ THỐNG CHÍNH (SYSTEM INITIALIZATION)
   ========================================================================== */
window.addEventListener("DOMContentLoaded", () => {
    // 1. Tải và đồng bộ hóa trạng thái
    loadStateFromLocalStorage();
    
    // 2. Kết xuất Giao diện
    renderProductCarousel();
    renderVideoGrid();
    updateNavbarUserUI();
    updateHeaderBadges();
    
    // 3. Khởi tạo các sự kiện
    setupStickyHeader();
    setupFiltersAndSearch();
    setupCarouselNavigation();
    setupGlobalDrawerEvents();
    setupAuthLogic();
    setupMobileMenu();
    
    // 4. Lập tức vẽ icon
    refreshLucideIcons();
    
    console.log("APEX ARENA khởi động thành công! Thực hiện bởi Sinh viên Nguyễn Bình Dương - MSSV 24DCNT0012");
});
