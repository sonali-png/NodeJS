// Our "database" - arrays of objects with realistic data
const USERS = [
    { 
        id: 1, 
        name: 'Alice Johnson', 
        email: 'alice@example.com', 
        age: 28, 
        city: 'New York' 
    },
    { 
        id: 2, 
        name: 'Bob Smith', 
        email: 'bob@example.com', 
        age: 34, 
        city: 'San Francisco' 
    },
    { 
        id: 3, 
        name: 'Charlie Brown', 
        email: 'charlie@example.com', 
        age: 25, 
        city: 'Chicago' 
    }
];

const POSTS = [
    { id: 1, userId: 1, title: 'My First Blog Post', content: 'This is Alice writing...', likes: 15 },
    { id: 2, userId: 1, title: 'Learning JavaScript', content: 'Promises are cool!', likes: 23 },
    { id: 3, userId: 2, title: 'Web Development Tips', content: 'Bob shares his wisdom...', likes: 42 },
    { id: 4, userId: 3, title: 'React vs Vue', content: 'Charlie compares frameworks', likes: 67 }
];
//Users can have many posts and those posts in turn can have many comments. 
const COMMENTS = [
    { id: 1, postId: 1, author: 'John', text: 'Great post Alice!' },
    { id: 2, postId: 1, author: 'Mary', text: 'Very helpful, thanks!' },
    { id: 3, postId: 2, author: 'Dave', text: 'I love async/await too!' },
    { id: 4, postId: 3, author: 'Sarah', text: 'Bob always has the best tips' }
];
function fetchUserDataPromise(userId){
    return new Promise((resolve, reject) =>{
        var user = USERS.find(x => x.id == userId);
        if(user){
            resolve(user);
        }
        else{
            reject("No user found");
        }
    });
}
function fetchUserPostPromise(userId){
    // var posts = POSTS.filter(p => p.userId == userId) //many posts
    return new Promise((resolve, reject) =>{
        var post = POSTS.find(p => p.userId == userId);
        var allPosts = POSTS.filter(p => p.userId == userId);
        if(post){
            resolve(post);
        }
        else{
            reject("No Post found");
        }
    });
    
}
function fetchAllUserPostPromise(userId){
    return new Promise((resolve, reject) =>{
        var allPosts = POSTS.filter(p => p.userId == userId);
        if(allPosts){
            resolve(allPosts);
        }
        else{
            reject("No Post found");
        }
    });
    
}
function fetchPostCommentPromise(postId){
    return new Promise((resolve, reject) =>{
        var comment = COMMENTS.find(c => c.postId == postId);
        if(comment){
            resolve(comment);
        }
        else{
            reject("No Comment found");
        }
    })
}
function fetchAllPostCommentPromise(post){
    return new Promise((resolve, reject) =>{
        let  allComments = COMMENTS.filter(c => c.postId == post.id);
       
        if(allComments){
            resolve(allComments);
        }
        else{
            reject("No Comment found");
        }
    })
}

console.log("Data for user 1");


// fetchUserDataPromise(1)
// .then(user =>{
//     return fetchUserPostPromise(user.id).then(post => ({user, post}));
// })
// .then(({user, post}) =>{
//     return fetchPostCommentPromise(post.id).then(comment => ({user, post, comment}))
// })
// .then(result =>{
//     console.log(result);
// })
// .catch(error =>{
//     console.error(error);
// });

/* best - async await */

// async function getUserDataFlow(userId){
//     try{
//         const user = await fetchUserDataPromise(userId);
//         const post = await fetchUserPostPromise(user.id);
//         const comment = await fetchPostCommentPromise(post.id);

//         console.log({user, post, comment});
//     }
//     catch(error){
//         console.log(error);
//     }
// }

// getUserDataFlow(1);

async function getUserDataFlow(userId){
    try{
        const user = await fetchUserDataPromise(userId);
        const posts = await fetchUserPostPromise(user.id);
        let pComments = [];

        for(let post of posts){
            const comments = await fetchAllPostCommentPromise(post);
            pComments.push({...post, comments});
        }

        console.log({user, posts, pComments});
    }
    catch(error){
        console.log(error);
    }
}

getUserDataFlow(1);