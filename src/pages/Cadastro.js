import { useState } from "react";
import { auth, db } from "../services/firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

export default function Cadastro() {
const [form, setForm] = useState({
  nome: "",
  sobrenome: "",
  data: "",
  email: "",
  senha: ""
});

const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const cadastrar = async () => {
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        form.email,
        form.senha
      );

      const user = userCredential.user;

      await setDoc(doc(db, "usuarios", user.uid), {
        nome: form.nome,
        sobrenome: form.sobrenome,
        data: form.data,
        email: form.email
      });

      alert("Cadastro realizado!");
      navigate("/");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div>
      <h2>Cadastro</h2>

      <input name="nome" placeholder="Nome" onChange={handleChange} />
      <input name="sobrenome" placeholder="Sobrenome" onChange={handleChange} />
      <input name="data" type="date" onChange={handleChange} />
      <input name="email" placeholder="Email" onChange={handleChange} />
      <input name="senha" type="password" placeholder="Senha" onChange={handleChange} />

      <button onClick={cadastrar}>Cadastrar</button>
    </div>
  ); 
  
}