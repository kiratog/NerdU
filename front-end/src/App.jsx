import { NavBar } from "./NavBar/NavBar"
import { Feed } from "./Feed/Feed"
import { useState } from "react";

function App() {
  const [active, setActive] = useState(null);

  return (
    <>
    <div className="flex flex-col min-h-screen">
      <NavBar active={active} setActive={setActive}/>
      <main className="flex flex-1 flex-col items-center justify-center">
        <Feed category={active}/>
      </main>
      <a href="" className="font-jersey self-baseline-last text-olive-500 m-10 place-self-end-safe">Kiran</a>
      </div>
    </>
  )
}

export default App
