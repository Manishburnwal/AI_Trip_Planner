import { Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import Login from "./pages/Login"
import { useEffect } from "react"
import api from "./lib/axios"
import { useDispatch, useSelector } from "react-redux"
import type { AppDispatch, RootState } from "./redux/store"
import { setUser } from "./redux/authSlice"
import LoadingScreen from "./components/LoadingScreen"

function App() {
  const dispatch = useDispatch<AppDispatch>()
  const {loading} = useSelector((state:RootState)=>state.auth)

  useEffect(()=>{
    const checkAuth = async ()=>{
      try {
        const {data} = await api.get("/api/auth/user")
        dispatch(setUser(data.user))
      } catch (error) {
        console.log(error)
        dispatch(setUser(null))
      }
    }

    checkAuth()

  },[dispatch])

  if(loading){
    return <LoadingScreen/>
  }

  return (
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/login" element={<Login/>}/>
    </Routes>
  )
}

export default App