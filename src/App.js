import Hello from "./components/Hello";
import Saudacao from "./components/Saudacao";
import Card from "./components/Card";
import Contador from "./components/Contador";
import Relogio from "./components/Relogio";
import TituloDinamico from "./components/TituloDinamico";
import Posts from "./components/Posts";
import CmapoNome from "./components/CampoNome";
// ...
function App() {
  return (
    <main style={{padding: 24 }}>
      <h1>Meu App React</h1>
      
      <Hello />
      <Saudacao nome = "João" />
      {/*<Saudacao /> {/* usa valor padrao "Visitante" */}
      <Card title = "Sobre mim" id = "card-sobre">
      </Card>
      <p>Estudando React com foco total!</p>
        
        <Card title="Interação">
          <Contador />
        </Card>
        
        <Card title="Relógio">
          <Relogio />
        </Card>

        <TituloDinamico texto="Esse título veio via prop!" />

        <Card title="Posts (fecth com useEffect)">
          <Posts />
        </Card>

        <Card title="Formulário controlado">
          <CmapoNome />
        </Card>


    </main>
  );
}
export default App;
