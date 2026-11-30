const { default: mongoose } = require("mongoose");

//sleep schema
let sleepModel = mongoose.Schema({
    date: Date,
    bedtime: String,
    wakeUpTime: String,
    quality: String,
    notes: String
},
{
    collection: "sleeprecords"
});

module.exports = mongoose.model('Sleep', sleepModel);