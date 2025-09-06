import { useState } from "react";

function Contador(){ 
    const [numero, setNumero] = useState(0);

    const incrementar = () => {
        // forma correta quando depende do valor anterior:
        setNumero((n) => n + 1);
    };

    const drecrementar = () => {
        setNumero((n) => n - 1);
    };
    const zerar = () => setNumero(0);

    return( 
        <div style = {{ marginTop: 16 }}>
            <p>Você clicou {numero} vezes</p>
            <button onClick={incrementar}>+1</button>{" "}
            <button onClick={drecrementar}>-1</button>{" "}
            <button onClick={zerar}>Zerar</button>
        </div>
    );
}
export default Contador;