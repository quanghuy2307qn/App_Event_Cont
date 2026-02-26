using app.sales from '../db/schema';

service SalesService {
    entity SalesOrders as projection on sales.SalesOrders;
}