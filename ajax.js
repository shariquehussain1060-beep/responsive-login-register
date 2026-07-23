const username = document.getElementById("username");

if (username) {

    username.addEventListener("keyup", function () {

        const message = document.getElementById("usernameMessage");

        if (username.value.length < 4) {
            message.innerHTML = "Username too short";
            message.style.color = "red";
        } else {

            setTimeout(() => {

                if (username.value.toLowerCase() === "admin") {
                    message.innerHTML = "Username already taken";
                    message.style.color = "red";
                } else {
                    message.innerHTML = "Username available";
                    message.style.color = "green";
                }

            }, 500);

        }

    });

}