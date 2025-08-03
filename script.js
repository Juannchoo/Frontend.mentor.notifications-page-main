console.log("Hello, World!");


const markAll = document.querySelector("#mark-all");
const numberElement = document.querySelector("#number");
const posts = document.querySelectorAll(".post");


console.log(markAll);

posts.forEach(post => {
    post.addEventListener("click", () => {
        post.querySelector(".status").classList.remove("not-read");

        UpdateNotifications();

    });
});

markAll.addEventListener("click", () => {
        const notReadElements = document.querySelectorAll(".not-read");

        notReadElements.forEach(notReadElements=>{
            notReadElements.classList.remove("not-read");


    });


    const notReadElementsActual = document.querySelectorAll(".not-read");
    numberElement.innerText = notReadElementsActual.length;

    UpdateNotifications();
})



const UpdateNotifications = () => {

    const notReadElementsActual = document.querySelectorAll(".not-read");
    numberElement.innerText = notReadElementsActual.length;

}

