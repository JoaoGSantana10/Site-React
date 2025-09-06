import { useState } from "react";

function CampoNome() {
    const [nome, setNome] = useState("");

    return (
        <div>
            <label htmlFor="nome">Nome:</label>
            <input
                id="nome"
                value={nome}
                onChangeCapture={(e) => setNome(e.target.value)}
                placeholder="Digite seu nome"
            />
            <p>Você digitiou: {nome || "-"}</p>
        </div>
    );
}
export default CampoNome;