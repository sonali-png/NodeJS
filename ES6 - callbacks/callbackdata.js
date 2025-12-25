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
function fetchUserData(userId, callback){
    var user = USERS.find(x => x.id == userId)
    if(user){
        callback(null, user);
    }
    else{
        callback("No user found");
    }
}
function fetchUserPost(userId, callback){
    // var posts = POSTS.filter(p => p.userId == userId) //many posts
    var post = POSTS.find(p => p.userId == userId);
    if(post){
        callback(null, post);
    }
    else{
        callback("No Post found");
    }
}
function fetchPostComment(postId, callback){
    var comment = COMMENTS.find(c => c.postId == postId);
    if(comment){
        callback(null, comment);
    }
    else{
        callback("No Comment found");
    }
}

console.log("Data for user 1");

fetchUserData(1, (error, user) =>{
    if(error) return console.error(error);

    fetchUserPost(user.id, (error, post) =>{
        if(error) return console.error(error);

        fetchPostComment(post.id, (error, comment) =>{
            if(error) return console.error(error);

            console.log("Done: ", {user, post, comment});
        });
    });
});
//callback hell -> callbacks functions calling other callback functions
