const moongose = require("mongoose");
const loanSchema = new moongose.Schema({
    Per_name: { type: String, required: true },
    B_title: { type: String},
    E_date: { type: Date, default: Date.now },
    Dev_date: { type: Date, default: (Date.now + 20 ) },
});

const Loan = moongose.model("Loan", loanSchema);

module.exports = Loan;
