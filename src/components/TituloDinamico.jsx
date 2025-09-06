import { useState, useEffect } from "react";

function TituloDinamico() {
    const [qtde, setQtde] = useState(0);

    useEffect(() => {
        document.title = `Itens: ${qtde}`;
    }, [qtde]); // roda toda vez que qtde mudar.
    
    return (
        <div style={{ marginTop: 16}}>
            <p>Itens: {qtde}</p>
            <button onClick={() => setQtde((n) => n + 1)}>Aidiconar item</button>
        </div>
    );
}
export default TituloDinamico;