import s from './App.module.css'
import logo from '/logo.png'
import { api } from './constants/api'
import { useEffect, useState } from 'react'

function App() {
  const [data,  setData] = useState([])
  const [page, setPage] = useState()
  const [inputPage, setInputPage] = useState("")


  useEffect(() => {
      const carrega = async () => {
        try {
          const response = await api.get(`/character/?page=${page}`)
          setData(response.data.results)
        } catch {
          console.error("Não foi possível buscar personagens")
        }
      }
      carrega()  
  }, [page])
  
  return (
    <>
    <div>
      <img width={200} src={logo} alt="Logo" className={s.logo}/>
    </div>
    <div>
      <label>Digite uma página de 1/42</label>
      <input type="Number" min={1} max={42} placeholder='1/42' value={inputPage} onChange={(e) => setInputPage(e.target.value)}/>
      <button onClick={() => setPage(Number(inputPage))}>BUSCAR</button>
    </div>
    <main>
      {data.map(item => {
        return(
          <div key={item.id} className={s.card}>
            <img src={item.image} alt={item.name} />
            <div>
              <h2>{item.name}</h2>
              <p>{item.status}</p>
              <p>{item.species}</p>
              <p>{item.gender}</p>
              <p>{item.location.name}</p>
            </div>
          </div>
        )
      })}
    </main>
    </>
  )
}

export default App
