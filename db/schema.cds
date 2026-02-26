namespace app.sales;

entity SalesOrders {
    key ID          : UUID;
        customer    : String(100);
        product     : String(100);
        quantity    : Integer;
        price       : Decimal(15,2);
        status      : String(20);
        createdAt    : Timestamp;
        updatedAt    : Timestamp;
}

