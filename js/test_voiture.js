    "use strict";

    const URL = "http://fbrc.esy.es/DWWM22053/Api/api.php/users";

    getListUsers(URL);

    // const NEWUSER = {
    //     id: "101",
    //     nom: "test",
    //     prenom: "t",
    //     email: "tt@gmail.com",
    // };

    // let input = 101
    // deleteUser(URL,input)

    // addUsers(URL, NEWUSER); 
    // getListUsers(URL);

   

    // MES FONCTIONS -------------------------
    
    /**
     * Récupère la liste des users
     * @param {string} url 
     */
    function getListUsers(url) {
        let requestOptions = {
            method: "GET" // par défaut
        };

        
        fetch(url, requestOptions)
            .then((response) => response.json())
            .then(function (data) {
                console.log("La requête GET a abouti avec la réponse JSON : ", data);
            })
            .catch(function (error) {
                console.log("La requête GET a échoué : ", error);
            });
    }

    
    /**
     * Créer une nouvelle user
     * @param {string} url 
     * @param {*} user 
     * 
     * @return {integer} numéro de la user ou -1
     */
    function addUsers(url, user) {
        let requestOptions = {
            method: "POST",
            body: JSON.stringify(user)
        };

        fetch(url, requestOptions)
            .then((response) => response.text())
            .then((data) => {
                console.log("La requête POST a abouti avec la réponse JSON : ", data);
                return data;
            })
            .catch((error) => {
                console.log("La requête POST a échoué : ", error);
                return -1;
            });
    }
    

    
    /**
     * supr un user avec son id
     * @param {*string} url 
     * @param {*number} id 
     */
    function deleteUser (url,id) { 
        let requestOptions = {
            method: "DELETE",
        };

        fetch(url + "/" + id, requestOptions)
            .then((response) => response.text())
            .then((data) => {
                console.log("La requête DELETE a abouti avec la réponse JSON : ", data);
            })
            .catch((error) => {
                console.log("La requête DELETE a échoué : ", error);
            });

    }

