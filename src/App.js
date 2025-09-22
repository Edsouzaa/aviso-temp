import { useEffect, useState } from 'react';
import './App.css';

function App() {
    const [visivel, setVisivel] = useState(true);

    useEffect(() =>{
      const timer = () => {
        setTimeout(() =>{setVisivel(false)}, 3000
      )};

      return(() => console.log("Sem timer"), clearTimeout(timer))
    }, [])
    return(
      <div>
        {visivel && <div>Essa mensagem sumira em 3 segundos</div>}
      </div>
    )
}

export default App;
