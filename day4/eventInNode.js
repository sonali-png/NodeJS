const EventEmitter = require("events");
class OrderManager extends EventEmitter {
    placeOrder(order) {
        console.log("Placing order");
        setTimeout(()=>{
            this.emit("orderPlaced", order);
        }, 3000);
    }
}
class EmailService {
    sendConfirmation(order) {
        console.log("Email Sending");
        setTimeout(()=> console.log("Email sent", order), 3000);
    }
}
class InventoryService{
    updateStock(order) {
        console.log("updating stock");
        setTimeout(()=> console.log("Stock changed", order.id), 2000);
    }
}
const orderManager = new OrderManager();
const emailService = new EmailService();
const inventoryService = new InventoryService();
orderManager.on("orderPlaced", (order) => {
    emailService.sendConfirmation(order);
    inventoryService.updateStock(order);
});
const newOrder = {id:3, item: "Laptop", qty:1};
orderManager.placeOrder(newOrder);