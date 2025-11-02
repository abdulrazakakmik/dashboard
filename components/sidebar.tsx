'use client'
import Link from "next/link"
import { 
  Clock, 
  Blocks, 
  Heart, 
  MessagesSquare, 
  List, 
  Layers, 
  Gift, 
  CalendarDays, 
  ListTodo, 
  UserSearch, 
  DollarSign, 
  Atom  
} from "lucide-react"
import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"

const links = [
  {
    icon: <Clock />,
    name: 'Dashboard',
  },
  {
    icon: <Blocks />,
    name: 'Products',
  },
  {
    icon: <Heart />,
    name: 'Favorites',
  },
  {
    icon: <MessagesSquare />,
    name: 'Inbox',
  },
  {
    icon: <List />,
    name: 'Order Lists',
  },
  {
    icon: <Layers />,
    name: 'Product Stock',
  },
  {
    icon: <DollarSign />,
    name: 'Pricing',
  },
  {
    icon: <CalendarDays />,
    name: 'Calendar',
  },
  {
    icon: <ListTodo />,
    name: 'To-do',
  },
  {
    icon: <UserSearch />,
    name: 'Contact',
  },
  {
    icon: <Gift />,
    name: 'Invoice',
  },
  {
    icon: <Atom />,
    name: 'UI Elements',
  },
]

const levels = [100, 200, 300, 400, 500, 600, 700, 800, 900];
// Map of allowed Tailwind hover classes
const hoverColors = {
  100: 'hover:bg-blue-100',
  200: 'hover:bg-blue-200',
  300: 'hover:bg-blue-300',
  400: 'hover:bg-blue-400',
  500: 'hover:bg-blue-500',
  600: 'hover:bg-blue-600',
  700: 'hover:bg-blue-700',
  800: 'hover:bg-blue-800',
  900: 'hover:bg-blue-900',
}

const Sidebar = () => {
    const [active, setActive] = useState<string>('Dashboard')
    const [randomHover, setRandomHover] = useState<string[]>([]);
    const pathname = usePathname();
    
    useEffect(() => {
      const randoms = links.map(() => {
        const randomLevel = levels[Math.floor(Math.random() * levels.length)];
        return hoverColors[randomLevel];
      })
      setRandomHover(randoms);
    },[])

    useEffect(() => {
      const currentPath = pathname.split('/').filter(Boolean).pop() || '';
      const currentLink = links.find(link =>
        link.name.toLowerCase().replace(/\s+/g, '-') === currentPath
      )
      setActive(currentLink ? currentLink.name : 'Dashboard')
  }, [pathname])

  return (
    <div className="px-4 bg-white w-[180px] text-sm " style={{ height: 'calc(100vh - 72px)'}}> 
      <ul className="space-y-4 py-6">
        {links.map((link, index) => {
          const linkPath = `/${link.name.toLowerCase().replace(/\s+/g, '-')}`;
          const isActive = active === link.name;
          const hoverClass = randomHover[index] || 'hover:bg-blue-500'
          return(
            <Link 
            href={linkPath}
            key={index} 
            onClick={() => setActive(link.name)}
            className={`flex relative p-2 items-center gap-4 text-gray-700 hover:text-white rounded-md cursor-pointer transition-colors
              ${hoverClass}
              ${isActive
                ? 'bg-blue-500 text-white after:content-[""] after:absolute after:-left-2 after:rounded-full after:top-0 after:h-full after:w-[4px] after:bg-blue-500'
                : ''
              }    
              `}
              >
            {link.icon}
            <span className="font-medium">{link.name}</span>
          </Link>
          )
        })}
      </ul>
    </div>
  )
}

export default Sidebar
