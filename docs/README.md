React
Primeiro Estudo de React

Primeiro passo:

    Instalar nvm;
    instalar versão do Node desejada;
    Criar projeto React com comando: npx create-react-app nome-do-seu-projeto ;

Passo 1 — Instalar Node.js e npm

O React precisa do Node.js (que já vem com o npm).

No Ubuntu, rode no terminal:

    sudo apt update;
    sudo apt install nodejs npm -y;

Depois, confirme a instalação:

    node -v;
    npm -v;

Passo 2 — Criar um novo projeto React

No terminal, escolha a pasta onde vai criar o projeto e rode:

`npx create-react-app meu-projeto;`

Entre na pasta criada:

    cd meu-projeto;

Passo 3 — Iniciar o servidor de desenvolvimento

Ainda dentro da pasta do projeto:

    npm start;

PASSO 4 — Criar e entender um componente funcional
o que é

Um componente funcional é uma função JS (nome em PascalCase) que recebe props e retorna JSX.
estrutura mínima

function MeuComponente(props) { return <div>algo aqui</div>; } export default MeuComponente;
regras importantes

    O nome começa com letra maiúscula (PascalCase).
    Retorna um único elemento “pai” (pode ser um fragmento <>...</>).
    Recebe dados pelas props.
    Você pode exportar default (importa sem chaves) ou exportar nomeado (importa com chaves).

    Abrir o projeto

    Abra o terminal na pasta do projeto:

cd meu-projeto; code .;

    (ou abra no editor que preferir)

    Limpar o App inicial (opcional, mas recomendado)

    Abra src/App.js e substitua pelo básico abaixo:

    `// src/App.js function App() { return (
    Meu App React

    Base limpa e pronta pra começar ✨
    ); } export default App;`
        Criar uma pasta de componentes
        Crie a pasta src/components/.
        Criar seu primeiro componente funcional

        Crie o arquivo src/components/Hello.jsx com:

        // src/components/Hello.jsx function Hello() { return <h2>Olá, React! 🚀</h2>; } export default Hello;
            Usar o componente no App

            Edite src/App.js para importar e renderizar:

            `import Hello from "./components/Hello"; function App() { return (
            Meu App React
            ); } export default App;`
            checklist de verificação (passo 4)
                O dev server (npm start) recompila sem erros.
                No navegador, você vê “Olá, React! 🚀” logo abaixo de “Meu App React”.

Passo 5: Props vs State
Conceito Rápido:

    Props: Dados de fora do componente (pai → filho). Imutáveis dentro do componente.
    State: Dados internos do componente, que mudam ao longo do tempo. usamos: useState .

Props na prática:

    crie src/components/Saudacao.jsx:

// src/components/Saudacao.jsx function Saudacao({ nome = "Visitante" }) { return <p>Olá, {nome}! Seja bem-vindo(a) 😄</p>; } export default Saudacao;

    Use no App.js(Duas formas para ver a diferença):

import Hello from "./components/Hello"; import Saudacao from "./components/Saudacao";

`function App() { return (
Meu App React
{/* usa valor padrão "Visitante" */} ); } export default App;`

Extras úteis de Props:

    children: conteúdo passado entre <components>…</components>;
    rest/spread: repassar props para elementos internos (…rest).

Exemplo:

`// src/components/Card.jsx function Card({ title, children, ...rest }) { return (
{title}
{children}
); } export default Card;`

Uso:

import Card from "./components/Card";

`

Estudando React com foco total! 💪
`
state na prática (com useState)

    Crie src/components/Contador.jsx:

// src/components/Contador.jsx import { useState } from "react";

function Contador() { const [numero, setNumero] = useState(0);

const incrementar = () => { // forma correta quando depende do valor anterior: setNumero((n) => n + 1); };

const decrementar = () => { setNumero((n) => n - 1); };

const zerar = () => setNumero(0);

`return (

Você clicou {numero} vezes
+1{" "} -1{" "} Zerar
); } export default Contador;`

    Use no App.js:

import Hello from "./components/Hello"; import Saudacao from "./components/Saudacao"; import Card from "./components/Card"; import Contador from "./components/Contador";

`function App() { return (
Meu App React
`

<Card title="Interação">

`<Contador />`  

</Card>

</main>

); } export default App;
checklist de verificação (passo 5)

    Clicar em +1/-1 muda o número na tela sem recarregar a página.
    Você entende que props vêm do pai e state é interno do componente.

PASSO 6 — Hooks useState e useEffect (detalhado)

Você já usou useState. Agora vamos ao useEffect, usado para efeitos colaterais:

    disparar código após renderizar (ex.: buscar dados, configurar timers, atualizar document.title, assinar eventos).
    dependências controlam quando o efeito roda.
    retornar uma função de limpeza para desfazer o efeito (ex.: limpar intervalos, remover listeners).

padrões de uso do useEffect

    Sem array de dependências → roda após toda renderização.
    Array vazio [] → roda uma vez (montagem).
    Com dependências [a, b] → roda quando a ou b mudarem.

exemplos práticos
A) Relógio com intervalo (timer + cleanup)

    Crie src/components/Relogio.jsx:

// src/components/Relogio.jsx import { useState, useEffect } from "react";

function Relogio() { const [hora, setHora] = useState(new Date().toLocaleTimeString());

useEffect(() => { const id = setInterval(() => { setHora(new Date().toLocaleTimeString()); }, 1000);

// limpeza: evita vazamento de memória quando o componente sai da tela
return () => clearInterval(id);

}, []); // roda só uma vez ao montar

return <p>Agora são {hora}</p>; }

export default Relogio;

    Use no App.js:

import Relogio from "./components/Relogio"; // ... <Card title="Relógio"> <Relogio /> </Card>
B) Efeito dependente do estado (atualizar título da aba)

// src/components/TituloDinamico.jsx import { useState, useEffect } from "react";

function TituloDinamico() { const [qtde, setQtde] = useState(0);

useEffect(() => { document.title = Itens: ${qtde}; }, [qtde]); // roda toda vez que qtde mudar

`return (

Itens: {qtde}
setQtde((n) => n + 1)}>Adicionar item
); } export default TituloDinamico;`
C) Buscando dados (com cleanup via AbortController)

    Dica: usar a API pública https://jsonplaceholder.typicode.com/posts?_limit=5 quando quiser testar.

// src/components/Posts.jsx import { useEffect, useState } from "react";

function Posts() { const [posts, setPosts] = useState([]); const [erro, setErro] = useState(null); const [carregando, setCarregando] = useState(true);

useEffect(() => { const ctrl = new AbortController();

async function carregar() {   try {     setCarregando(true);     setErro(null);     const resp = await fetch(       "<https://jsonplaceholder.typicode.com/posts?_limit=5>",       { signal: ctrl.signal }     );     if (!resp.ok) throw new Error(HTTP ${resp.status});     const json = await resp.json();     setPosts(json);   } catch (e) {     if (e.name !== "AbortError") setErro(e.message);   } finally {     setCarregando(false);   } }

carregar(); return () => ctrl.abort(); // cleanup cancela a requisição se o comp. desmontar

}, []);

if (carregando) return <p>Carregando...</p>; if (erro) return <p>Erro: {erro}</p>;

`return (

    {posts.map((p) => (
    {[p.id](http://p.id/)}. {p.title}
    ))} 

); } export default Posts;`

Uso:

import Posts from "./components/Posts"; // ... <Card title="Posts (fetch com useEffect)"> <Posts /> </Card>
pontos de atenção do useEffect

    Nunca chame hooks dentro de condições/loops; sempre no topo do componente.
    Cuidado com dependências: se você usa uma variável dentro do efeito, normalmente ela vai na lista de deps.
    Em modo dev com React.StrictMode, os efeitos podem rodar duas vezes (monta/desmonta) para te ajudar a encontrar efeitos sem cleanup. Isso é esperado no dev.

checklist de verificação (passo 6)

    Relógio atualiza a cada segundo.
    O título da aba muda conforme você clica em “Adicionar item”.
    A lista de posts aparece (ou “Carregando...” e depois os itens).

PASSO 7 — JSX a fundo
o que é

JSX = sintaxe que parece HTML dentro do JavaScript. O build transforma JSX em chamadas de React.createElement.
regras principais

    Um elemento pai no retorno (use <>...</> se não quiser uma <div> extra).
    Use className (não class), htmlFor (não for), eventos em camelCase (onClick).
    Expressões JS entre chaves {}.
    Atributo style recebe um objeto JS (camelCase nas propriedades).

exemplos essenciais
expressões e condicionais

const nome = "React"; const online = true;

`return ( <>
Bem-vindo ao {nome}
{online ?

Status: Online ✔️
:

Status: Offline ❌
} {online &&

Isso só aparece se online for true
} );`

listas com map e key

const linguagens = ["JS", "TS", "Python"];

`

    {linguagens.map((lang) => (

    {lang}
    ))} 

`

classes e estilos

<div className="caixa destaque">Texto</div>

`<div style={{ backgroundColor: "#f5f5f5", padding: 12 }}> Com estilo inline
`

fragmentos

`return ( <>
Título

Sem div extra
);`

eventos

<button onClick={() => alert("clicou!")}>Clique</button>

componentes controlados (inputs)

import { useState } from "react";

function CampoNome() { const [nome, setNome] = useState("");

`return (
Nome: setNome(e.target.value)} placeholder="Digite seu nome" />

Você digitou: {nome || "—"}
); } export default CampoNome;`

Uso:

import CampoNome from "./components/CampoNome"; // ... <Card title="Formulário controlado"> <CampoNome /> </Card>
Checklist de verificação (passo 7)

    Você consegue mapear arrays em listas com key.
    Consegue usar condicionais (? : e &&) para mostrar/ocultar coisas.
    Consegue controlar inputs com value + onChange.

App consolidado (colagem rápida)

Se quiser ver tudo junto funcionando, seu src/App.js pode ficar assim:

import Hello from "./components/Hello"; import Saudacao from "./components/Saudacao"; import Card from "./components/Card"; import Contador from "./components/Contador"; import Relogio from "./components/Relogio"; import TituloDinamico from "./components/TituloDinamico"; import Posts from "./components/Posts"; import CampoNome from "./components/CampoNome";

`function App() { return (
Meu App React
`

<Hello />   <Saudacao nome="João" />   <Saudacao />

<Card title="Interação (State)">     <Contador />   </Card>

<Card title="Relógio (useEffect + cleanup)">     <Relogio />   </Card>

<Card title="Título da aba (dependências do useEffect)">     <TituloDinamico />   </Card>

<Card title="Posts (fetch)"> <Posts /> </Card>

<Card title="Formulário controlado (JSX)">     <CampoNome />   </Card> </main>

); } export default App;
