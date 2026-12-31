import { Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import Login from "./pages/Login"
import { useEffect } from "react"
import api from "./lib/axios"

function App() {

  useEffect(()=>{
    const checkAuth = async ()=>{
      try {
        const {data} = await api.get("/api/auth/user")
        console.log(data)
      } catch (error) {
        console.log(error)
      }
    }

    checkAuth()

  },[])

  return (
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/login" element={<Login/>}/>
    </Routes>
  )
}

export default App