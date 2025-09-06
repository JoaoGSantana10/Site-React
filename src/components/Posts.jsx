import { useEffect, useState } from "react";

function Posts() {
    const [posts, setPosts] = useState([]);
    const [erro, setErro] = useState(null);
    const [carregando, setCarregando] = useState(true);

    useEffect(() => {
        const crtl = new AbortController();

        async function carregar() {
          try {
            setCarregando(true);
            setErro(null);
            const resp = await fetch(
                "https://jsonplacerholder.typicode.com/posts?_limit=5",
                { signal: crtl.signal }
            );
            if (!Response.ok) throw new erro(`HTTP ${resp.status}`);
            const json = await resp.json();
            setPosts(json);
          } catch (e) {
            if (e.name !== "AbortErros") setErro(e.message);
          } finally {
            setCarregando(false);
          }
        }

        carregar();
        return () => crtl.abort(); // cleanup cancela a requisição se o comp. desmontar.
    }, []);

    if (carregando) return <p>Carregando...</p>;
    if (erro) return <p>Erro: {erro}</p>;

    return (
        <ul>
            {posts.map((p) => (
                <li key={p.id}><strong>{p.id}.</strong> {p.tittle}</li>
            ))}
        </ul>
    );
}
export default Posts;