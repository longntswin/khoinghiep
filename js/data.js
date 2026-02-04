/**
 * STARTUP MASTER - GAME DATA
 * Constants, configurations, and game data
 */

// ============================================
// GAME CONSTANTS
// ============================================

const GAME_CONSTANTS = {
    INITIAL_CAPITAL: 200000000, // 200 million VND
    TOTAL_MONTHS: 12,
    MIN_CASH_WARNING: 0.2, // 20% of initial capital (more conservative)
    MIN_CASH_DANGER: 0.1, // 10% of initial capital

    // Capital levels for difficulty selection
    CAPITAL_LEVELS: {
        hard: {
            id: 'hard',
            name: 'Khó (Thực tế)',
            capital: 200000000, // 200 triệu
            description: 'Vốn ít, áp lực cao. Giống startup thực tế.',
            difficulty: '🔥🔥🔥',
            color: '#ef4444'
        },
        normal: {
            id: 'normal',
            name: 'Trung bình',
            capital: 300000000, // 300 triệu
            description: 'Vốn vừa phải, cơ hội tốt hơn.',
            difficulty: '🔥🔥',
            color: '#f59e0b'
        },
        easy: {
            id: 'easy',
            name: 'Dễ',
            capital: 500000000, // 500 triệu
            description: 'Vốn dồi dào, dễ thở hơn nhiều.',
            difficulty: '🔥',
            color: '#10b981'
        },
        rich: {
            id: 'rich',
            name: 'Giàu có',
            capital: 1000000000, // 1 tỷ
            description: 'Vốn rất lớn, gần như không thể thua.',
            difficulty: '✨',
            color: '#8b5cf6'
        }
    },

    // Market volatility
    MARKET_VOLATILITY: 0.15, // 15% random fluctuation
    COMPETITOR_PRESSURE: 0.05, // 5% customer loss per month from competition

    // Hidden costs (THỰC TẾ VN)
    UNEXPECTED_COST_CHANCE: 0.3, // 30% chance of unexpected costs each month
    UNEXPECTED_COST_RANGE: [2000000, 8000000], // 2-8 million VND (giá VN thực tế)

    // Economic factors
    INFLATION_RATE: 0.02, // 2% monthly cost increase
    RECESSION_CHANCE: 0.1, // 10% chance of recession each month
};

// ============================================
// BUSINESS MODELS CONFIGURATION
// ============================================

const MODELS = {
    'cafe-thien': {
        id: 'cafe-thien',
        name: 'Cafe Thiền',
        displayName: 'Cafe Thiền',
        icon: '☕',
        description: 'Không gian yên tĩnh, trải nghiệm tâm linh',

        // CAPEX - Chi phí đầu tư ban đầu (trừ ngay từ 200 triệu)
        capex: {
            renovation: 50000000,      // 50 triệu - Sửa sang, trang trí thiền
            equipment: 30000000,       // 30 triệu - Máy pha cafe, bàn ghế
            licenses: 5000000,         // 5 triệu - Giấy phép kinh doanh
            initialInventory: 10000000, // 10 triệu - Nguyên liệu ban đầu
            marketing: 15000000,       // 15 triệu - Marketing khai trương
            total: 110000000           // TỔNG: 110 triệu
        },

        // Financial parameters (SAU KHI TRỪ CAPEX: 200M - 110M = 90M)
        initialCash: 200000000,
        actualStartingCash: 90000000,  // Cash thực tế sau CAPEX
        fixedCost: 25000000, // 25 million/month (rent cao, utilities, 3-4 nhân viên)
        variableCost: 30000, // 30k per customer (nguyên liệu chất lượng)
        price: 75000, // 75k per customer (giá cạnh tranh)
        initialCustomers: 150, // Ít khách ban đầu (mới mở)

        // Special metrics
        specialMetrics: {
            silenceScore: 70, // Chưa hoàn hảo ban đầu
            retention: 30, // Retention thấp khi mới mở
        },

        // Initial stats (THẤP HƠN)
        brand: 20, // Thương hiệu mới, chưa ai biết
        ops: 40, // Vận hành còn vụng về

        // Focus area
        focus: 'Retention Rate',
        difficulty: 2,
    },

    'workshop-nuoc-hoa': {
        id: 'workshop-nuoc-hoa',
        name: 'workshop-nuoc-hoa',
        displayName: 'Workshop Nước hoa',
        icon: '🌸',
        description: 'Trải nghiệm DIY, marketing sáng tạo',

        // CAPEX - Chi phí đầu tư ban đầu
        capex: {
            renovation: 40000000,      // 40 triệu - Thiết kế studio đẹp
            equipment: 25000000,       // 25 triệu - Dụng cụ, chai lọ, nguyên liệu
            licenses: 5000000,         // 5 triệu - Giấy phép
            initialInventory: 30000000, // 30 triệu - Nguyên liệu cao cấp
            marketing: 20000000,       // 20 triệu - Marketing (CAC cao)
            total: 120000000           // TỔNG: 120 triệu
        },

        // Financial parameters (SAU CAPEX: 200M - 120M = 80M)
        initialCash: 200000000,
        actualStartingCash: 80000000,
        fixedCost: 18000000, // 18 million/month (thuê studio đẹp, nhân viên hướng dẫn)
        variableCost: 180000, // 180k per customer (nguyên liệu cao cấp)
        price: 350000, // 350k per workshop ticket
        initialCustomers: 40, // RẤT ÍT khách ban đầu (niche market)

        // Special metrics
        specialMetrics: {
            cac: 800000, // CAC cao (khó tìm khách)
            marketingEfficiency: 30, // Marketing kém hiệu quả ban đầu
        },

        // Initial stats (YẾU)
        brand: 15, // Thương hiệu mới hoàn toàn
        ops: 35, // Vận hành phức tạp

        // Focus area
        focus: 'CAC (Chi phí tìm khách)',
        difficulty: 3,
    },

    'app-chan-nuoi': {
        id: 'app-chan-nuoi',
        name: 'app-chan-nuoi',
        displayName: 'App Chăn nuôi',
        icon: '📱',
        description: 'Công nghệ số hóa nông nghiệp',

        // CAPEX - Chi phí đầu tư ban đầu (Tech startup tốn kém)
        capex: {
            development: 80000000,     // 80 triệu - Phát triển app (6 tháng)
            infrastructure: 20000000,  // 20 triệu - AWS setup, domain, SSL
            licenses: 10000000,        // 10 triệu - Licenses, legal
            initialMarketing: 30000000, // 30 triệu - Marketing launch
            total: 140000000           // TỔNG: 140 triệu
        },

        // Financial parameters (SAU CAPEX: 200M - 140M = 60M) - RẤT ÍT!
        initialCash: 200000000,
        actualStartingCash: 60000000,  // Ít nhất, burn rate cao!
        fixedCost: 35000000, // 35 million/month (servers AWS, 5-6 developers, marketing)
        variableCost: 8000, // 8k per user (server cost tăng)
        price: 50000, // 50k per user/month (giá thấp để cạnh tranh)
        initialCustomers: 50, // RẤT ÍT users ban đầu (khó penetrate)

        // Special metrics
        specialMetrics: {
            churnRate: 35, // Churn rate CAO (nông dân khó giữ)
            userBase: 50,
            productMarketFit: 15, // PMF rất thấp ban đầu
        },

        // Initial stats (YẾU NHẤT)
        brand: 10, // App mới, không ai biết
        ops: 30, // Tech startup vận hành khó

        // Focus area
        focus: 'User Base Growth',
        difficulty: 3,
    },

    'san-xuat-cafe': {
        id: 'san-xuat-cafe',
        name: 'san-xuat-cafe',
        displayName: 'Sản xuất Cafe gói',
        icon: '📦',
        description: 'Sản xuất quy mô, phân phối rộng',

        // CAPEX - Chi phí đầu tư ban đầu (Vốn nặng nhất)
        capex: {
            factory: 60000000,         // 60 triệu - Thuê + sửa nhà máy
            equipment: 50000000,       // 50 triệu - Máy rang, đóng gói
            licenses: 10000000,        // 10 triệu - Giấy phép ATTP, VSTP
            initialInventory: 20000000, // 20 triệu - Nguyên liệu đầu tiên
            packaging: 10000000,       // 10 triệu - Bao bì, nhãn mác
            total: 150000000           // TỔNG: 150 triệu (CAO NHẤT)
        },

        // Financial parameters (SAU CAPEX: 200M - 150M = 50M) - RẤT NGUY HIỂM!
        initialCash: 200000000,
        actualStartingCash: 50000000,  // Chỉ còn 50M, burn rate 40M/tháng!
        fixedCost: 40000000, // 40 million/month (thuê nhà máy, máy móc, nhân công)
        variableCost: 18000, // 18k per package (nguyên liệu, bao bì)
        price: 35000, // 35k per package (giá sỉ thấp)
        initialCustomers: 500, // Ít đơn hàng ban đầu (chưa có kênh phân phối)

        // Special metrics
        specialMetrics: {
            inventory: 1000, // Tồn kho ban đầu (sản xuất trước)
            inventoryCost: 2000000, // 2 million/month storage cost
            accountsReceivable: 0,
            distributionChannels: 0, // Chưa có kênh nào
        },

        // Initial stats (TRUNG BÌNH)
        brand: 25, // Thương hiệu mới
        ops: 45, // Vận hành nhà máy phức tạp

        // Focus area
        focus: 'Supply Chain',
        difficulty: 2,
    },
};

// ============================================
// EVENTS DATA
// ============================================

const EVENTS = {
    // ========== CAFE THIEN EVENTS ==========
    'cafe-thien': [
        {
            id: 'ct-01',
            month: 2,
            title: 'Đối thủ mở quán Karaoke',
            description: 'Một quán Karaoke vừa mở ngay bên cạnh quán cafe của bạn. Tiếng ồn ảnh hưởng đến không gian yên tĩnh mà bạn đang xây dựng.',
            choices: [
                {
                    text: 'Đầu tư cách âm (30 triệu)',
                    effects: {
                        cash: -30000000,
                        silenceScore: 20,
                        brand: 10,
                    }
                },
                {
                    text: 'Chấp nhận mất khách',
                    effects: {
                        customers: -50,
                        silenceScore: -15,
                        brand: -5,
                    }
                }
            ]
        },
        {
            id: 'ct-02',
            month: 4,
            title: 'Cơ hội hợp tác với Influencer',
            description: 'Một influencer về thiền định muốn quay video tại quán của bạn. Chi phí 20 triệu nhưng có thể tăng độ nhận diện thương hiệu.',
            choices: [
                {
                    text: 'Hợp tác (20 triệu)',
                    effects: {
                        cash: -20000000,
                        brand: 25,
                        customers: 100,
                    }
                },
                {
                    text: 'Từ chối để giữ không gian riêng tư',
                    effects: {
                        silenceScore: 10,
                        brand: -5,
                    }
                }
            ]
        },
        {
            id: 'ct-03',
            month: 6,
            title: 'Mở rộng thực đơn',
            description: 'Khách hàng yêu cầu thêm đồ ăn nhẹ healthy. Đầu tư 15 triệu cho bếp và nguyên liệu.',
            choices: [
                {
                    text: 'Mở rộng thực đơn',
                    effects: {
                        cash: -15000000,
                        price: 15000,
                        customers: 50,
                        ops: -10,
                    }
                },
                {
                    text: 'Giữ nguyên concept chỉ cafe',
                    effects: {
                        silenceScore: 5,
                        ops: 5,
                    }
                }
            ]
        },
        {
            id: 'ct-04',
            month: 8,
            title: 'Tổ chức Workshop Thiền',
            description: 'Bạn có thể tổ chức workshop thiền định vào cuối tuần. Chi phí 10 triệu, thu về 25 triệu nếu thành công.',
            choices: [
                {
                    text: 'Tổ chức workshop',
                    effects: {
                        cash: 15000000,
                        brand: 15,
                        ops: -5,
                    }
                },
                {
                    text: 'Tập trung vào cafe',
                    effects: {
                        ops: 10,
                    }
                }
            ]
        },
        {
            id: 'ct-05',
            month: 10,
            title: 'Khách hàng VIP',
            description: 'Một doanh nhân muốn thuê không gian riêng mỗi tuần với giá 40 triệu/tháng, nhưng sẽ chiếm chỗ của khách thường.',
            choices: [
                {
                    text: 'Chấp nhận khách VIP',
                    effects: {
                        cash: 40000000,
                        customers: -80,
                        brand: 10,
                    }
                },
                {
                    text: 'Từ chối để phục vụ mọi người',
                    effects: {
                        brand: 5,
                        customers: 30,
                    }
                }
            ]
        },
    ],

    // ========== WORKSHOP NUOC HOA EVENTS ==========
    'workshop-nuoc-hoa': [
        {
            id: 'wnh-01',
            month: 2,
            title: 'KOL Review Tiêu Cực',
            description: 'Một KOL review rằng mùi hương quá nồng. Video có 100k views và đang viral.',
            choices: [
                {
                    text: 'Thu hồi sản phẩm và cải tiến (40 triệu)',
                    effects: {
                        cash: -40000000,
                        brand: 15,
                        ops: 10,
                    }
                },
                {
                    text: 'Giải thích và phản hồi công khai',
                    effects: {
                        brand: -10,
                        customers: -20,
                    }
                }
            ]
        },
        {
            id: 'wnh-02',
            month: 4,
            title: 'Chiến dịch Facebook Ads',
            description: 'Agency đề xuất chạy Facebook Ads với 30 triệu, dự kiến mang về 100 khách mới.',
            choices: [
                {
                    text: 'Chạy quảng cáo (30 triệu)',
                    effects: {
                        cash: -30000000,
                        customers: 100,
                        cac: -50000,
                    }
                },
                {
                    text: 'Tập trung organic marketing',
                    effects: {
                        customers: 20,
                        brand: 5,
                    }
                }
            ]
        },
        {
            id: 'wnh-03',
            month: 6,
            title: 'Hợp tác với Spa',
            description: 'Chuỗi spa muốn đặt hàng 200 chai/tháng với giá sỉ. Lợi nhuận thấp hơn nhưng ổn định.',
            choices: [
                {
                    text: 'Chấp nhận đơn hàng sỉ',
                    effects: {
                        cash: 20000000,
                        customers: -30,
                        ops: 10,
                    }
                },
                {
                    text: 'Tập trung bán lẻ giá cao',
                    effects: {
                        price: 50000,
                        brand: 10,
                    }
                }
            ]
        },
        {
            id: 'wnh-04',
            month: 8,
            title: 'Mở chi nhánh thứ 2',
            description: 'Có cơ hội thuê mặt bằng tốt ở quận khác. Chi phí 60 triệu setup, tăng 50% doanh thu.',
            choices: [
                {
                    text: 'Mở chi nhánh (60 triệu)',
                    effects: {
                        cash: -60000000,
                        customers: 120,
                        fixedCost: 5000000,
                        ops: -15,
                    }
                },
                {
                    text: 'Tập trung phát triển chi nhánh hiện tại',
                    effects: {
                        ops: 15,
                        brand: 10,
                    }
                }
            ]
        },
        {
            id: 'wnh-05',
            month: 10,
            title: 'Sự kiện Pop-up Store',
            description: 'Trung tâm thương mại mời tham gia sự kiện cuối tuần. Chi phí 15 triệu, tiếp cận 500+ khách hàng tiềm năng.',
            choices: [
                {
                    text: 'Tham gia sự kiện',
                    effects: {
                        cash: 10000000,
                        brand: 20,
                        customers: 80,
                    }
                },
                {
                    text: 'Không tham gia',
                    effects: {
                        ops: 5,
                    }
                }
            ]
        },
    ],

    // ========== APP CHAN NUOI EVENTS ==========
    'app-chan-nuoi': [
        {
            id: 'acn-01',
            month: 2,
            title: 'Dịch bệnh lở mồm long móng',
            description: 'Dịch bệnh bùng phát. Nông dân cần tính năng theo dõi sức khỏe gia súc khẩn cấp. Phát triển tốn 25 triệu.',
            choices: [
                {
                    text: 'Phát triển tính năng mới (25 triệu)',
                    effects: {
                        cash: -25000000,
                        customers: 200,
                        productMarketFit: 20,
                        churnRate: -5,
                    }
                },
                {
                    text: 'Giữ nguyên tính năng hiện tại',
                    effects: {
                        customers: -50,
                        churnRate: 10,
                    }
                }
            ]
        },
        {
            id: 'acn-02',
            month: 4,
            title: 'Đối thủ cạnh tranh',
            description: 'Một startup khác ra mắt app tương tự với giao diện đẹp hơn. Bạn cần đầu tư UX/UI.',
            choices: [
                {
                    text: 'Redesign app (35 triệu)',
                    effects: {
                        cash: -35000000,
                        brand: 20,
                        churnRate: -10,
                        customers: 100,
                    }
                },
                {
                    text: 'Tập trung tính năng độc quyền',
                    effects: {
                        productMarketFit: 10,
                        customers: 30,
                    }
                }
            ]
        },
        {
            id: 'acn-03',
            month: 6,
            title: 'Hợp tác với Hợp tác xã',
            description: 'Hợp tác xã lớn muốn mua gói doanh nghiệp cho 500 thành viên. Giá 15 triệu/tháng.',
            choices: [
                {
                    text: 'Phát triển gói doanh nghiệp',
                    effects: {
                        cash: 15000000,
                        customers: 500,
                        ops: -10,
                    }
                },
                {
                    text: 'Tập trung khách hàng cá nhân',
                    effects: {
                        customers: 50,
                        ops: 10,
                    }
                }
            ]
        },
        {
            id: 'acn-04',
            month: 8,
            title: 'Tính năng AI dự đoán',
            description: 'Có thể thêm AI dự đoán giá thị trường. Chi phí R&D 50 triệu nhưng rất hấp dẫn người dùng.',
            choices: [
                {
                    text: 'Đầu tư AI (50 triệu)',
                    effects: {
                        cash: -50000000,
                        customers: 300,
                        productMarketFit: 30,
                        brand: 25,
                        price: 20000,
                    }
                },
                {
                    text: 'Hoàn thiện tính năng cơ bản',
                    effects: {
                        ops: 15,
                        churnRate: -5,
                    }
                }
            ]
        },
        {
            id: 'acn-05',
            month: 10,
            title: 'Mở rộng sang thủy sản',
            description: 'Người nuôi tôm cá yêu cầu phiên bản cho thủy sản. Thị trường mới nhưng cần đầu tư.',
            choices: [
                {
                    text: 'Mở rộng sang thủy sản (40 triệu)',
                    effects: {
                        cash: -40000000,
                        customers: 250,
                        ops: -15,
                    }
                },
                {
                    text: 'Tập trung chăn nuôi',
                    effects: {
                        productMarketFit: 15,
                        ops: 10,
                    }
                }
            ]
        },
    ],

    // ========== SAN XUAT CAFE EVENTS ==========
    'san-xuat-cafe': [
        {
            id: 'sxc-01',
            month: 2,
            title: 'Siêu thị lớn đặt hàng',
            description: 'Chuỗi siêu thị muốn nhập 5000 gói/tháng nhưng nợ 3 tháng mới trả tiền.',
            choices: [
                {
                    text: 'Chấp nhận điều kiện',
                    effects: {
                        customers: 5000,
                        accountsReceivable: 175000000,
                        cash: -75000000,
                    }
                },
                {
                    text: 'Từ chối, bán cho đại lý nhỏ',
                    effects: {
                        customers: 500,
                        cash: 10000000,
                    }
                }
            ]
        },
        {
            id: 'sxc-02',
            month: 4,
            title: 'Giá cà phê nhân tăng',
            description: 'Giá nguyên liệu tăng 30%. Bạn phải tăng giá bán hoặc chấp nhận lợi nhuận thấp.',
            choices: [
                {
                    text: 'Tăng giá bán',
                    effects: {
                        price: 10000,
                        customers: -200,
                    }
                },
                {
                    text: 'Giữ nguyên giá',
                    effects: {
                        variableCost: 5000,
                        brand: 10,
                    }
                }
            ]
        },
        {
            id: 'sxc-03',
            month: 6,
            title: 'Mở rộng nhà máy',
            description: 'Đơn hàng tăng cao, cần mở rộng công suất. Chi phí 80 triệu, tăng 100% sản lượng.',
            choices: [
                {
                    text: 'Mở rộng nhà máy (80 triệu)',
                    effects: {
                        cash: -80000000,
                        customers: 2000,
                        fixedCost: 10000000,
                        ops: 20,
                    }
                },
                {
                    text: 'Giữ nguyên quy mô',
                    effects: {
                        ops: 10,
                    }
                }
            ]
        },
        {
            id: 'sxc-04',
            month: 8,
            title: 'Chứng nhận Organic',
            description: 'Có thể xin chứng nhận cà phê organic. Chi phí 30 triệu, bán giá cao hơn 50%.',
            choices: [
                {
                    text: 'Xin chứng nhận (30 triệu)',
                    effects: {
                        cash: -30000000,
                        price: 17500,
                        brand: 25,
                        customers: -300,
                    }
                },
                {
                    text: 'Giữ sản phẩm thông thường',
                    effects: {
                        customers: 300,
                    }
                }
            ]
        },
        {
            id: 'sxc-05',
            month: 10,
            title: 'Xuất khẩu',
            description: 'Nhà nhập khẩu Nhật muốn đặt 10,000 gói/tháng. Giá tốt nhưng yêu cầu chất lượng cao.',
            choices: [
                {
                    text: 'Chấp nhận đơn xuất khẩu',
                    effects: {
                        cash: 100000000,
                        customers: 10000,
                        ops: -20,
                        brand: 30,
                    }
                },
                {
                    text: 'Tập trung thị trường nội địa',
                    effects: {
                        ops: 15,
                        customers: 500,
                    }
                }
            ]
        },
    ],
};

// ============================================
// ACHIEVEMENTS DATA
// ============================================

const ACHIEVEMENTS = [
    {
        id: 'survivor',
        name: 'Người sống sót',
        description: 'Hoàn thành 12 tháng',
        icon: '🏆',
        condition: (state) => state.currentMonth >= 12
    },
    {
        id: 'cash-king',
        name: 'Vua tiền mặt',
        description: 'Kết thúc với hơn 300 triệu',
        icon: '💰',
        condition: (state) => state.cash > 300000000
    },
    {
        id: 'frugal',
        name: 'Kẻ tiết kiệm',
        description: 'Burn rate dưới 15 triệu/tháng',
        icon: '🐌',
        condition: (state, engine) => engine.getAverageBurnRate() < 15000000
    },
    {
        id: 'growth-master',
        name: 'Vua tăng trưởng',
        description: 'Tăng khách hàng hơn 200%',
        icon: '📈',
        condition: (state, engine) => {
            const model = MODELS[state.model];
            return state.customers > model.initialCustomers * 3;
        }
    },
    {
        id: 'risk-taker',
        name: 'Bậc thầy rủi ro',
        description: 'Từng có cash dưới 20 triệu nhưng vẫn thắng',
        icon: '🎲',
        condition: (state, engine) => engine.minCashReached < 20000000 && state.cash > 0
    },
    {
        id: 'brand-builder',
        name: 'Người xây thương hiệu',
        description: 'Brand score trên 80',
        icon: '⭐',
        condition: (state) => state.brand > 80
    },
    {
        id: 'ops-excellence',
        name: 'Vận hành xuất sắc',
        description: 'Ops score trên 80',
        icon: '⚙️',
        condition: (state) => state.ops > 80
    },
    {
        id: 'profitable',
        name: 'Sinh lời',
        description: 'ROI dương',
        icon: '💹',
        condition: (state, engine) => engine.getROI() > 0
    },
];

// ============================================
// EXPORT
// ============================================

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        GAME_CONSTANTS,
        MODELS,
        EVENTS,
        ACHIEVEMENTS
    };
}
