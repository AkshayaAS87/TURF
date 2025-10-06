// // const mongoose=require('mongoose')
// // require('dotenv').config()
// // const mongo_url=process.env.MONGO_URL;
// // const connectDB=async()=>{
// //     try{
// //         await mongoose.connect(mongo_url);
// //         console.log('mongoDB connected')
// //     }catch(err){
// //         console.log(err)
// //         process.exit(1)

// //     }

// // }

// // module.exports=connectDB;
// const mongoose = require("mongoose");

// const connectDB = async () => {
//     try {
//         await mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/turfDB", {
//             useNewUrlParser: true,
//             useUnifiedTopology: true,
//         });
//         console.log("✅ MongoDB Connected");
//     } catch (err) {
//         console.error("❌ DB Connection Failed", err.message);
//         process.exit(1);
//     }
// };

// module.exports = connectDB;
const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/turfDB", {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log("MongoDB Connected");
    } catch (err) {
        console.error(" DB Connection Failed", err.message);
        process.exit(1);
    }
};

module.exports = connectDB;
