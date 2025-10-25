fetch("https://jsonplaceholder.typicode.com/users")
    .then((res) => {
        return res.json()
    }).then((res) => {
        const use = res.map(user => user.name);
        console.log("Username:", use);

    }).catch((err) => {
        console.log(err);
    });


    const postsContainer = document.getElementById("posts");
    
async function loadPosts(userId) {
    postsContainer.innerHTML = "Loading...";
    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`);
        const posts = await response.json();
        postsContainer.innerHTML = "";
        posts.forEach(post => {
            const li = document.createElement("li");
            li.textContent = post.title;
            postsContainer.appendChild(li);
        });
    } catch (error) {
        postsContainer.innerHTML = "Failed to load posts.";
        console.error("Error fetching posts:", error);
    }
}




export class Shape {
    constructor(draw) {
        this.draw = draw;
    }
    toString(){
        return `${this.draw} Area: ${this.area()} ,and Parameter: ${this.parameter()}`;
    }
}   

export class Circle extends Shape {
    constructor(radius){
        super("Circle");
        this.radius = radius;
    }
    area() {
        return Math.PI * this.radius * this.radius;
    }

    parameter() {
        return 2 * Math.PI * this.radius;
    }

    toString() {
        return `Circle - Area: ${this.area().toFixed(2)}, Perimeter: ${this.parameter().toFixed(2)}`;
    }
}

export class Square extends Shape {
    constructor(side){
        super("Square")
        this.side = side;
    }
    area() {
        return this.side *this.side;
    }

    parameter() {
        return 4 * this.side;
    }

    toString() {
        return `Square - Area: ${this.area()}, Perimeter: ${this.parameter()}`;
    }
}

export class Rectangle extends Shape {
    constructor(width, height){
        super("Rectangle");
        this.width = width;
        this.height = height;
    }
    area() {
        return this.width * this.height;
    }
    parameter() {
        return 2 * (this.width + this.height);
    }
    toString() {
        return `Rectangle - Area: ${this.area()}, Perimeter: ${this.parameter()}`;
    }
}
