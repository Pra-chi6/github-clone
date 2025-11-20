require("dotenv").config();
const AWS = require('aws-sdk');



AWS.config.update({
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,    
    region: "ap-south-1" });


    
console.log("Access Key:",process.env.AWS_ACCESS_KEY_ID);
console.log("Secret key:",
    process.env.AWS_SECRET_ACCESS_KEY ? "Loaded" : "Missing"
);
const s3 = new AWS.S3();
const S3_BUCKET = "samplesigma";

module.exports = { s3, S3_BUCKET };
