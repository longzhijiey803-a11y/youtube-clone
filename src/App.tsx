import { Header } from "@/components/Header"
import { Sidebar } from "@/components/Sidebar"

function App() {
  return (
    <div className="min-h-svh bg-background">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-6">
          <p className="text-muted-foreground">ここに動画カードが入ります</p>
        </main>
      </div>
    </div>
  )
}

export default App
