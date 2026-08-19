import { NavBar } from "./NavBar/NavBar"
import { Feed } from "./Feed/Feed"

function App() {
  return (
    <>
    <div className="flex flex-col min-h-screen">
      <NavBar />
      <main className="flex flex-1 flex-col items-center justify-center">
        <Feed />
      </main>
      <a href="" className="font-jersey self-baseline-last text-olive-500 m-10 place-self-end-safe">Kiran</a>
      </div>
    </>
  )
}

export default App
