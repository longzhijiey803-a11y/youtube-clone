import { Home, Flame, ListVideo, Library, History } from "lucide-react"
import { cn } from "@/lib/utils"

type MenuItem = {
  label: string
  icon: React.ComponentType<{ className?: string }>
  active?: boolean
}

const menu: MenuItem[] = [
  { label: "ホーム", icon: Home, active: true },
  { label: "急上昇", icon: Flame },
  { label: "登録チャンネル", icon: ListVideo },
  { label: "ライブラリ", icon: Library },
  { label: "履歴", icon: History },
]

export function Sidebar() {
  return (
    <aside className="hidden w-[220px] shrink-0 border-r md:block">
      <nav className="sticky top-14 flex flex-col gap-1 p-3">
        {menu.map((item) => {
          const Icon = item.icon
          return (
            <a
              key={item.label}
              href="#"
              className={cn(
                "flex items-center gap-4 rounded-lg px-3 py-2 text-sm hover:bg-muted",
                item.active && "bg-muted font-bold"
              )}
            >
              <Icon className="size-5" />
              <span>{item.label}</span>
            </a>
          )
        })}
      </nav>
    </aside>
  )
}
