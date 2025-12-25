// 1) CommonJS
//2) ES Modeules (modern)
const user1 = {
    name:'Arun',
    age:25,
    greet(){
        return `I am ${this.name}`;    
    }
};
module.exports = user1;

/* export data */
exports.supportEmail = 'something@someone.com';