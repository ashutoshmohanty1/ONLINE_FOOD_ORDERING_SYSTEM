
const Order = require("../model/order.model");

const updateDeliveredOrders = async () => {
    try {
        const result = await Order.updateMany(
            {
                orderStatus: {
                    $in: ["confirmed", "preparing", "out_for_delivery"]
                },
                estimatedDeliveryAt: {
                    $lte: new Date()
                }
            },
            {
                $set: {
                    orderStatus: "delivered"
                }
            }
        );

        if (result.modifiedCount > 0) {
            console.log(
                `${result.modifiedCount} order(s) automatically marked as delivered`
            );
        }

    } catch (error) {
        console.error("Automatic delivery update error:", error);
    }
};

const startOrderScheduler = () => {
    // Check immediately when the server starts
    updateDeliveredOrders();

    // Check every 60 seconds
    setInterval(updateDeliveredOrders, 60 * 1000);

    console.log("Order delivery scheduler started");
};

module.exports = startOrderScheduler;
