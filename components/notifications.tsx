import { Settings, CalendarDays, User, ShieldBan } from "lucide-react"

const notifications = [
    {
        icon: <Settings />,
        color: 'bg-blue-400',
        name: 'Settings',
        desc: 'Update Dashboard',
    },
    {
        icon: <CalendarDays />,
        color: 'bg-pink-400',
        name: 'Event Update',
        desc: 'Update Dashboard',
    },
    {
        icon: <User />,
        color: 'bg-purple-400',
        name: 'Profile',
        desc: 'Update Dashboard',
    },
    {
        icon: <ShieldBan />,
        color: 'bg-blue-400',
        name: 'Application Error',
        desc: 'Check your running application',
    }
]

const Notifications = () => {
  return (
    <div className="divide-y-2 p-2 *:pl-4 divide-gray-500/30 bg-white rounded-2xl">
        <div className="font-bold text-lg mb-2 text-black">Notification</div>
        <div className="my-2">
            {
                notifications.map((notification, index) => (
                    <div key={index} className="group flex items-center space-x-4 py-2 hover:bg-gray-200/40 transition-all duration-300 rounded-2xl p-2 cursor-pointer">
                        <div className={`p-2 rounded-full ${notification.color}`}>
                            {notification.icon}
                        </div>
                        <div>
                            <div className="font-semibold text-black">{notification.name}</div>
                            <div className="text-sm text-gray-600 group-hover:text-black">{notification.desc}</div>
                        </div>
                    </div>
                ))
            }
        </div>
        <div className="opacity-30 text-black text-center cursor-pointer hover:text-white hover:bg-gray-400 w-fit m-auto px-4 py-2 rounded-2xl">
            See all notifications
        </div>
    </div>
  )
}

export default Notifications
