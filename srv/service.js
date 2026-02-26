const cds = require('@sap/cds');

module.exports = cds.service.impl(async function (){
    const { SalesOrders } = this.entities;

    //Before create
    this.before('CREATE', SalesOrders , (req) => {
        if(req.data.quantity <= 0){
            req.error(400, 'Quantity must be greater than zero');
        }
        req.data.createdAt = new Date();
        req.data.status    = 'NEW';
    });

    //Before update
    this.before('UPDATE',SalesOrders, (req) => {
        req.data.updatedAt = new Date();
    })

    //Custom action : confirm order
    this.on('ConfirmOrder' , async (req) => {
        const { ID } = req.data;
        await UPDATE(SalesOrders).set({ status: 'CONFIRMED'}).where({ ID });
        return {message : `Order ${id} confirmed`};
    })
});