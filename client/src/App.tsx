import { Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import Login from "./pages/Login"
import { useEffect } from "react"
import api from "./lib/axios"
import { useDispatch } from "react-redux"
import type { AppDispatch } from "./redux/store"

function App() {
  const dispatch = useDispatch<AppDispatch>()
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