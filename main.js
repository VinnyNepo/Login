import { initializeApp } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-app.js";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-auth.js";

// Minha configuração do Firebase
const firebaseConfig = {
    apiKey: "AIzaSyAa_d73r09b1QGzJXhVYzY7llUq4hEUbZ0",
    authDomain: "login-dsw.firebaseapp.com",
    projectId: "login-dsw",
    storageBucket: "login-dsw.firebasestorage.app",
    messagingSenderId: "556044420313",
    appId: "1:556044420313:web:0e1ef2578e5c90cb32eac8"
};

// Inicialização do Firebase
const app = initializeApp(firebaseConfig);

// Inicialização do Auth
const auth = getAuth(app);

// Quero usar o Google Provider para autenticar com Google 
const provider = new GoogleAuthProvider();
provider.setCustomParameters({ prompt: 'select_account' });

// variável global para armazenar o usuário autenticado
let user = null;

// autenticar com Google usando o popup ao clicar no botão login com google
const btnGoogle = document.querySelector('#GoogleBtn');
btnGoogle.addEventListener('click', async () => {
    const result = await signInWithPopup(auth, provider);
    if(result){
        user = result.user;
        // Salva o token no localStorage
        localStorage.setItem('authToken', user.accessToken);
        localStorage.setItem('userEmail', user.email);
        localStorage.setItem('userName', user.displayName);
        
        // Exibe os dados do usuário
        const userInfo = document.querySelector('#user');
        userInfo.style.display = 'block';
        document.querySelector('#user-photo').src = user.photoURL;
        document.querySelector('#user-name').textContent = user.displayName;
        document.querySelector('#user-email').textContent = user.email;
        
        // Redireciona para a loja após login bem-sucedido
        setTimeout(() => {
            window.location.href = 'loja.html';
        }, 2000);
    }
    console.log(result);

} );

const btnGetData = document.querySelector('#getData');
btnGetData.addEventListener('click', async () => {
    if(!user){
        alert('Faça login com Google para acessar os dados');
        return;
    }
    const result = await fetch('http://localhost:3000/data', {
        headers: {
            Authorization: `Bearer ${user.accessToken}`
        }
    });

    console.log(result);

    const data = await result.json();
    const divResult = document.querySelector('#result');
    divResult.innerHTML = '';
    data.forEach(item => {
        divResult.innerHTML += `
            - ${item.name}<br>
        `;
    });
});