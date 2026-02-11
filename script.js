// ====== INSCRIPTION ======
const btnInscrire = document.getElementById("inscrire");
if(btnInscrire){
    btnInscrire.addEventListener("click", () => {
        const pseudo = document.getElementById("pseudo").value;
        const mdp = document.getElementById("mdp").value;
        const mdp2 = document.getElementById("mdp2").value;

        if(!pseudo || !mdp || !mdp2){
            alert("Remplis tous les champs !");
            return;
        }
        if(mdp !== mdp2){
            alert("Les mots de passe ne correspondent pas !");
            return;
        }

        let users = JSON.parse(localStorage.getItem("users") || "[]");
        if(users.find(u => u.pseudo === pseudo)){
            alert("Pseudo déjà utilisé !");
            return;
        }

        users.push({pseudo: pseudo, mdp: mdp, posts: []});
        localStorage.setItem("users", JSON.stringify(users));

        alert("Compte créé ! Tu peux maintenant te connecter.");
        window.location.href = "login.html";
    });
}

// ====== CONNEXION ======
const btnConnexion = document.getElementById("connexion");
if(btnConnexion){
    btnConnexion.addEventListener("click", () => {
        const pseudo = document.getElementById("pseudoLogin").value;
        const mdp = document.getElementById("mdpLogin").value;

        if(!pseudo || !mdp){
            alert("Remplis tous les champs !");
            return;
        }

        let users = JSON.parse(localStorage.getItem("users") || "[]");
        const user = users.find(u => u.pseudo === pseudo && u.mdp === mdp);

        if(!user){
            alert("Pseudo ou mot de passe incorrect !");
            return;
        }

        localStorage.setItem("currentUser", JSON.stringify(user));
        alert("Connexion réussie !");
        window.location.href = "index.html";
    });
}

// ====== PAGE ACCUEIL / POSTS ======
window.addEventListener("DOMContentLoaded", () => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    const welcome = document.getElementById("welcome");
    const postsDiv = document.getElementById("posts");
    const postInput = document.getElementById("newPost");
    const postBtn = document.getElementById("postBtn");
    const logoutBtn = document.getElementById("logout");

    if(currentUser){
        welcome.textContent = `Connecté : ${currentUser.pseudo}`;

        // Afficher les posts
        displayPosts();

        // Ajouter un post
        if(postBtn){
            postBtn.addEventListener("click", () => {
                const text = postInput.value;
                if(!text) return;

                let users = JSON.parse(localStorage.getItem("users") || "[]");
                const idx = users.findIndex(u => u.pseudo === currentUser.pseudo);

                // Ajouter date au post
                const now = new Date();
                const postObj = {
                    text: text,
                    date: now.toLocaleString()
                };
                users[idx].posts.push(postObj);
                localStorage.setItem("users", JSON.stringify(users));

                postInput.value = "";
                displayPosts();
            });
        }

        // Déconnexion
        if(logoutBtn){
            logoutBtn.addEventListener("click", () => {
                localStorage.removeItem("currentUser");
                alert("Déconnecté !");
                window.location.reload();
            });
        }

        // Fonction pour afficher tous les posts
        function displayPosts(){
            postsDiv.innerHTML = "<h3>Fil d’actualité :</h3>";
            let users = JSON.parse(localStorage.getItem("users") || "[]");

            users.forEach(u => {
                u.posts.forEach(p => {
                    const pEl = document.createElement("p");
                    if(typeof p === "object"){
                        pEl.textContent = `${u.pseudo} (${p.date}) : ${p.text}`;
                    } else {
                        pEl.textContent = `${u.pseudo} : ${p}`;
                    }
                    postsDiv.appendChild(pEl);
                });
            });
        }

    } else {
        // Si personne n'est connecté
        if(postsDiv) postsDiv.innerHTML = "<p>Connecte-toi pour poster.</p>";
        if(welcome) welcome.textContent = "Non connecté";
    }
});
