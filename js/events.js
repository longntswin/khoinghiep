/**
 * STARTUP MASTER - EVENTS SYSTEM
 * Random events and crisis management
 */

/**
 * Events Manager Class
 * Handles random events, crises, and market fluctuations
 */
class EventsManager {

    constructor(gameEngine) {
        this.gameEngine = gameEngine;
        this.triggeredEvents = [];
    }

    /**
     * Check and trigger random negative events
     * @returns {object|null} Event object or null
     */
    checkRandomEvents() {
        const events = [];

        // 1. Unexpected costs (30% chance)
        if (Math.random() < GAME_CONSTANTS.UNEXPECTED_COST_CHANCE) {
            events.push(this.generateUnexpectedCost());
        }

        // 2. Competitor attack (20% chance)
        if (Math.random() < 0.2) {
            events.push(this.generateCompetitorEvent());
        }

        // 3. Economic recession (10% chance)
        if (Math.random() < GAME_CONSTANTS.RECESSION_CHANCE) {
            events.push(this.generateRecessionEvent());
        }

        // 4. Staff crisis (15% chance)
        if (Math.random() < 0.15) {
            events.push(this.generateStaffCrisis());
        }

        // 5. Customer complaint (25% chance)
        if (Math.random() < 0.25) {
            events.push(this.generateCustomerComplaint());
        }

        // Return random event from triggered ones
        if (events.length > 0) {
            return events[Math.floor(Math.random() * events.length)];
        }

        return null;
    }

    /**
     * Generate unexpected cost event
     */
    generateUnexpectedCost() {
        const costs = [
            {
                title: '💸 Sửa chữa bất ngờ',
                description: 'Máy lạnh hỏng / Ống nước vỡ / Thiết bị hư. Cần sửa chữa khẩn cấp.',
                cost: this.randomCost()
            },
            {
                title: '🚨 Phạt vi phạm',
                description: 'Thanh tra vệ sinh thực phẩm / PCCC phát hiện vi phạm. Phải nộp phạt.',
                cost: this.randomCost()
            },
            {
                title: '📄 Giấy phép hết hạn',
                description: 'Giấy phép kinh doanh cần gia hạn. Chi phí và thời gian xử lý.',
                cost: this.randomCost()
            },
            {
                title: '🔧 Bảo trì thiết bị',
                description: 'Thiết bị cần bảo trì định kỳ để tránh hỏng hóc lớn hơn.',
                cost: this.randomCost()
            }
        ];

        const event = costs[Math.floor(Math.random() * costs.length)];

        return {
            id: 'unexpected-cost-' + Date.now(),
            title: event.title,
            description: event.description + ` Chi phí: ${FinancialCalculator.formatCurrency(event.cost)}`,
            choices: [
                {
                    text: `Thanh toán ngay (${FinancialCalculator.formatCurrency(event.cost)})`,
                    effects: {
                        cash: -event.cost
                    }
                },
                {
                    text: 'Trì hoãn (rủi ro cao hơn sau)',
                    effects: {
                        cash: -Math.floor(event.cost * 0.5),
                        ops: -10,
                        brand: -5
                    }
                }
            ]
        };
    }

    /**
     * Generate competitor event
     */
    generateCompetitorEvent() {
        const events = [
            {
                title: '⚔️ Đối thủ giảm giá sốc',
                description: 'Đối thủ giảm giá 30% để cạnh tranh. Bạn mất khách nếu không phản ứng.',
                customerLoss: 50,
                priceDrop: 10000
            },
            {
                title: '🎯 Đối thủ chạy quảng cáo lớn',
                description: 'Đối thủ đầu tư marketing mạnh, chiếm thị phần của bạn.',
                customerLoss: 30,
                brandLoss: 10
            },
            {
                title: '🆕 Đối thủ mới xuất hiện',
                description: 'Một startup mới với vốn lớn vừa gia nhập thị trường.',
                customerLoss: 40,
                brandLoss: 5
            }
        ];

        const event = events[Math.floor(Math.random() * events.length)];

        return {
            id: 'competitor-' + Date.now(),
            title: event.title,
            description: event.description,
            choices: [
                {
                    text: 'Giảm giá để cạnh tranh',
                    effects: {
                        price: -(event.priceDrop || 5000),
                        customers: Math.floor((event.customerLoss || 30) * 0.5)
                    }
                },
                {
                    text: 'Giữ nguyên, chấp nhận mất khách',
                    effects: {
                        customers: -(event.customerLoss || 30),
                        brand: -(event.brandLoss || 5)
                    }
                }
            ]
        };
    }

    /**
     * Generate recession event
     */
    generateRecessionEvent() {
        return {
            id: 'recession-' + Date.now(),
            title: '📉 Suy thoái kinh tế',
            description: 'Nền kinh tế suy giảm. Người tiêu dùng thắt chặt chi tiêu. Doanh thu giảm mạnh.',
            choices: [
                {
                    text: 'Cắt giảm chi phí để sống sót',
                    effects: {
                        customers: -Math.floor(this.gameEngine.state.customers * 0.2),
                        fixedCost: -Math.floor(this.gameEngine.state.fixedCost * 0.15),
                        ops: -15
                    }
                },
                {
                    text: 'Giữ nguyên và chờ hồi phục',
                    effects: {
                        customers: -Math.floor(this.gameEngine.state.customers * 0.3),
                        cash: -10000000
                    }
                }
            ]
        };
    }

    /**
     * Generate staff crisis
     */
    generateStaffCrisis() {
        const crises = [
            {
                title: '👥 Nhân viên giỏi nghỉ việc',
                description: 'Nhân viên chủ chốt xin nghỉ để sang công ty khác. Cần tuyển và đào tạo người mới.',
                cost: 8000000, // 8 triệu (tuyển dụng + đào tạo)
                opsLoss: 20
            },
            {
                title: '🤒 Nhân viên ốm đồng loạt',
                description: 'Nhiều nhân viên ốm cùng lúc. Thiếu người, chất lượng phục vụ giảm.',
                cost: 3000000, // 3 triệu (thuê tạm, OT)
                opsLoss: 15,
                customerLoss: 20
            },
            {
                title: '💰 Yêu cầu tăng lương',
                description: 'Nhân viên yêu cầu tăng lương do lạm phát. Không tăng thì họ sẽ nghỉ.',
                cost: 5000000, // 5 triệu (tăng lương 1 tháng cho team)
                opsLoss: 10
            }
        ];

        const crisis = crises[Math.floor(Math.random() * crises.length)];

        return {
            id: 'staff-crisis-' + Date.now(),
            title: crisis.title,
            description: crisis.description,
            choices: [
                {
                    text: `Giải quyết ngay (${FinancialCalculator.formatCurrency(crisis.cost)})`,
                    effects: {
                        cash: -crisis.cost,
                        ops: 5
                    }
                },
                {
                    text: 'Không xử lý (rủi ro)',
                    effects: {
                        ops: -crisis.opsLoss,
                        customers: -(crisis.customerLoss || 0),
                        brand: -5
                    }
                }
            ]
        };
    }

    /**
     * Generate customer complaint
     */
    generateCustomerComplaint() {
        const complaints = [
            {
                title: '😡 Khách hàng phàn nàn công khai',
                description: 'Khách hàng đăng review 1 sao trên Facebook. Đang viral với 50k views.',
                brandLoss: 15,
                customerLoss: 30
            },
            {
                title: '🤢 Vấn đề vệ sinh',
                description: 'Khách phát hiện vấn đề vệ sinh. Tin đồn lan nhanh trên mạng xã hội.',
                brandLoss: 20,
                customerLoss: 50
            },
            {
                title: '⏰ Phục vụ chậm',
                description: 'Nhiều khách phàn nàn phải chờ quá lâu. Đánh giá giảm mạnh.',
                brandLoss: 10,
                customerLoss: 20
            }
        ];

        const complaint = complaints[Math.floor(Math.random() * complaints.length)];

        return {
            id: 'complaint-' + Date.now(),
            title: complaint.title,
            description: complaint.description,
            choices: [
                {
                    text: 'Xin lỗi công khai + khuyến mãi (10 triệu)',
                    effects: {
                        cash: -10000000, // 10 triệu (voucher + PR)
                        brand: 10,
                        customers: Math.floor(complaint.customerLoss * 0.3)
                    }
                },
                {
                    text: 'Im lặng và cải thiện dần',
                    effects: {
                        brand: -complaint.brandLoss,
                        customers: -complaint.customerLoss
                    }
                }
            ]
        };
    }

    /**
     * Random cost between range
     */
    randomCost() {
        const [min, max] = GAME_CONSTANTS.UNEXPECTED_COST_RANGE;
        return Math.floor(Math.random() * (max - min) + min);
    }

    /**
     * Apply market volatility to customer count
     */
    applyMarketVolatility(customers) {
        const volatility = GAME_CONSTANTS.MARKET_VOLATILITY;
        const fluctuation = (Math.random() - 0.5) * 2 * volatility;
        const newCustomers = Math.floor(customers * (1 + fluctuation));
        return Math.max(0, newCustomers);
    }

    /**
     * Apply competitor pressure
     */
    applyCompetitorPressure(customers) {
        const loss = Math.floor(customers * GAME_CONSTANTS.COMPETITOR_PRESSURE);
        return Math.max(0, customers - loss);
    }

    /**
     * Apply inflation to costs
     */
    applyInflation(cost) {
        return Math.floor(cost * (1 + GAME_CONSTANTS.INFLATION_RATE));
    }
}

// ============================================
// EXPORT
// ============================================

if (typeof module !== 'undefined' && module.exports) {
    module.exports = EventsManager;
}
