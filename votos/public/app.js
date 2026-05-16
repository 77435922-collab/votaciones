    import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
    import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
    import { getFirestore, doc, setDoc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

    const firebaseConfig = {
       apiKey: "AIzaSyABk0kNtisenhWxMO2PFHj9rCP3pZCDErQ",
       authDomain: "votaciones-b688e.firebaseapp.com",
       projectId: "votaciones-b688e",
       storageBucket: "votaciones-b688e.firebasestorage.app",
       messagingSenderId: "881297045421",
       appId: "1:881297045421:web:257c5851de13c0285b9324"
    };

    const app = initializeApp(firebaseConfig);
    const auth = getAuth(app);
    const db = getFirestore(app);

    const btn = document.getElementById('btnRegistrar');

    // Función de registro
    async function registrarUsuario() {
        // Captura de valores con IDs corregidos
        const email = document.getElementById('email').value.trim();
        const pass = document.getElementById('pass').value.trim();
        const nombre = document.getElementById('v_nombre').value.trim();
        const paterno = document.getElementById('v_paterno').value.trim();
        const materno = document.getElementById('v_materno').value.trim();
        const dni = document.getElementById('v_dni').value.trim();
        const grupo = document.getElementById('v_grupo').value.trim();

        // Validaciones básicas
        if(!email || !pass || !dni || !nombre) {
            alert("Porfavor rellene los datos vacíos.");
            return;
        }

        if(pass.length < 6 && pass.length > 10) {
            alert("La contraseña debe tener al menos 6 caracteres y no más de 10.");
            return;
        }

        btn.disabled = true;
        btn.innerText = "Registrando usuario...";

        try {
            // 1. Crear usuario en Firebase Auth
            const userCredential = await createUserWithEmailAndPassword(auth, email, pass);
            const user = userCredential.user;

            // 2. Crear documento en Firestore con el UID del usuario
            await setDoc(doc(db, "usuarios", user.uid), {
                nombre: nombre,
                paterno: paterno,
                materno: materno,
                dni: dni,
                grupo: grupo,
                haVotado: false // Importante para que el sistema le deje votar
            });

            alert("✅ ¡Cuenta creada! Procede a votar.");
            window.location.href = "voto.html";

        } catch (error) {
            console.error("Error detallado:", error);
            btn.disabled = false;
            btn.innerText = "REGISTRARSE Y VOTAR";

            if(error.code === 'auth/email-already-in-use') {
                alert("Ese correo ya está registrado.");
            } else if(error.code === 'auth/invalid-email') {
                alert("El formato del correo no es válido.");
            } else {
                alert("Error: " + error.message);
            }
        }
    }

    // Event Listener para el botón
    btn.addEventListener('click', registrarUsuario);