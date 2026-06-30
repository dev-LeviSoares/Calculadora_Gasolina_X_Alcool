import { useState, type FormEvent } from 'react'
import './App.css'
import logoImg from './assets/logo.png'

interface InfoProps {
  titulo: string;
  gasolina: string | number;
  alcool: string | number;
}

function App() {
  
  const [ gasolinaInput, setGasolinaInput ] = useState<number>(1);
  const [ alcoolInput, setAlcoolInput ] = useState<number>(1);
  const [ info, setInfo ] = useState<InfoProps>();

  function formatarMoeda(valor: number) {
    const valorFormatado = valor.toLocaleString("pt-br",
      {
        style: 'currency',
        currency: "BRL"
      }
    );

    return valorFormatado
  }

  function calcular(event: FormEvent) {
    event.preventDefault();

    const calculo = (alcoolInput / gasolinaInput)
    
    if(calculo <= 0.7) {
      setInfo({
        titulo: "Compensa colocar álcool!",
        alcool: formatarMoeda(alcoolInput),
        gasolina: formatarMoeda(gasolinaInput)
      })
    } else {
      setInfo({
        titulo: "Compensa colocar gasolina!",
        alcool: formatarMoeda(alcoolInput),
        gasolina: formatarMoeda(gasolinaInput)
      })
    }
  }

  
  return (
    <div>
      <main className='container'>
        <img 
          className='logo'
          src={logoImg} 
          alt="Logo da calculadora de gasolina ou alcool" 
        />

        <h1 className='title'>Qual a melhor opção?</h1>

        <form className='form' onSubmit={calcular}>
          <label>Álcool (preço por litro): </label>
          <input 
            className='input'
            type="number"
            placeholder='4.99'
            min="1"
            step="0.01"
            value={ alcoolInput }
            onChange={(e) => setAlcoolInput(Number(e.target.value))}
            required
          />

          <label>Gasolina (preço por litro): </label>
          <input 
            className='input'
            type="number"
            placeholder='4.99'
            min="1"
            step="0.01"
            value={gasolinaInput}
            onChange={(e) => setGasolinaInput(Number(e.target.value))}
            required
          />

          <input className="button" type="submit" value="Calcular" />
        </form>
        
        {info && Object.keys(info).length > 0 && (
          <section className="result">
            <h2 className='result-title'> {info.titulo}</h2>
            <span>Gasolina {info.gasolina}</span>
            <span>Álcool {info.alcool}</span>
          </section>
        )}

      </main>
    </div>
  )
}

export default App