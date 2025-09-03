import { useState } from "react";
import styles from "./Form.module.css";

function Form() {

    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");

    function cadastrarUsuario(event){
        event.preventDefault();
        console.log(`Cadastrou o email: ${email} e a senha: ${senha}`)
    }

    return (
        <div className={styles.formContainer}>
            <h1 className={styles.title}>Meu cadastro</h1>
            <form onSubmit={cadastrarUsuario}>
                <div className={styles.formGroup}>
                    <label htmlFor="email" className={styles.label}>Email:</label>
                    <input 
                        type="email"
                        id="email"
                        name="email" 
                        placeholder="Digite seu email" 
                        className={styles.input}
                        onChange={(event) => setEmail(event.target.value)}/>
                </div>
                <div className={styles.formGroup}>
                    <label htmlFor="senha" className={styles.label}>Senha:</label>
                    <input
                        type="password"
                        id="senha"
                        name="senha"
                        placeholder="Digite sua senha"
                        className={styles.input}
                        onChange={(event) => setSenha(event.target.value)}/>
                </div>
                <div>
                    <input type="submit" value="Cadastrar" className={styles.submitButton} />
                </div>
            </form>
        </div>
    )
}

export default Form;