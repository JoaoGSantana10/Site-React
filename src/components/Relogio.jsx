import { useState, useEffect } from "react";

function Relogio() {
    const [hora, setHora] = useState(new Date().toLocaleTimeString());

    useEffect(() => {
      const id = setInterval(() => {
        setHora(new Date().toLocaleTimeString());
    }, 1000);
    
    // limpeza: evita vazamento de memória quando o componente sai da tela.
      return () => clearInterval(id);
    }, []); // roda só uma vez ao montar.

    return <p>Agora são {hora}</p>
}

export default Relogio;