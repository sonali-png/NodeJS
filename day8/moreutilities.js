/*
Password: abcdef123 --> aksdjfhklsjdhksjdfhkshk
*/

const crypto = require("crypto");

//generate random data
console.log("Random bytes: ", crypto.randomBytes(16).toString('hex'));
console.log("Random bytes: ", crypto.randomBytes(16).toString());

//GUID or UUID -> Unique Indentifier
console.log("GUID: ", crypto.randomUUID());

//Hashing 
//Data (any length) --> Hashing Algorithm --> text (constant length) - MD5, SHA-256, SHA-512
const pw = "abcdef12345";
const sha512Hash = crypto.createHash("sha512").update(pw).digest("hex");
console.log("Password Hash: ", sha512Hash);

//salting: add random text to password

function hashPassword(password){
    const salt = crypto.randomBytes(16).toString("hex");
    const hash = crypto.pbkdf2Sync(password, salt, 10000, 64, 'sha512').toString('hex');
    return { salt, hash };
}

//Symmetric Encryption, (reversible)
//Asymmetric encryption (irreversible)

function verifyPassword(password, salt, hash){
    const hashToVerify = crypto.pbkdf2Sync(password, salt, 10000, 64, 'sha512').toString('hex');
    return hashToVerify === hash;
}

const newHash = hashPassword("abcdef@123");
console.log(newHash);
console.log(verifyPassword("abcdef@123", newHash.salt, newHash.hash));