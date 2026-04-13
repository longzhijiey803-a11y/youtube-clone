import { Menu, Search, Video, Bell } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="sticky top-0 z-50 flex h-14 items-center justify-between gap-4 border-b bg-background px-4">
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="size-5" />
        </Button>
        <a href="/" className="flex items-center gap-1 font-bold text-xl">
          <span className="flex size-7 items-center justify-center rounded-md bg-red-600 text-white">
            <Video className="size-4" />
          </span>
          <span>MyTube</span>
        </a>
      </div>

      <div className="flex max-w-xl flex-1 items-center">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            placeholder="検索"
            className="w-full rounded-full pl-9"
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="hidden sm:inline-flex">
          <Bell className="size-5" />
        </Button>
        <Avatar className="size-8">
          <AvatarFallback className="bg-muted text-sm">U</AvatarFallback>
        </Avatar>
      </div>
    </header>
  )
}
