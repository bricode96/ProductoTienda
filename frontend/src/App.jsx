import { Routes, Route } from "react-router-dom"
import  Home  from "./page/Home"
import { Box } from "@chakra-ui/react"
import  NavBar  from "./components/NavBar"
import Create from "./page/Create"


function App() {


  return (
    <Box minH={"100vh"}>
      <NavBar></NavBar> 
      <Routes>
          <Route path="/" element={< Home />}  />
          <Route path="/create" element={< Create />} />
      </Routes>
         
    </Box>
  )
}

export default App
