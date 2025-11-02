import { GridDemo } from "@/components";
import { Users, Box,ChartLine,History, TrendingUp, TrendingDown } from "lucide-react";
const information = [
  {
    header: 'Total User',
    number: '40,689',
    icon: <Users size={30} />,
    iconColor: 'text-purple-600',
    iconBgColor: 'bg-purple-300/40',
    arrow: <TrendingUp size={12} />,
    arrowColor: 'text-green-300',
    percent: '8.5%',
    desc: 'Up from yesterday'
  },
  {
    header: 'Total Order',
    number: '10293',
    icon: <Box size={30} />,
    iconColor: 'text-yellow-600',
    iconBgColor: 'bg-yellow-300/40',
    arrow: <TrendingUp size={12} />,
    arrowColor: 'text-green-300',
    percent: '1.3%',
    desc: 'Up from past week'
  },
  {
    header: 'Total Sales',
    number: '89,000$',
    icon: <ChartLine size={30} />,
    iconColor: 'text-green-600',
    iconBgColor: 'bg-green-300/40',
    arrow: <TrendingDown size={12} />,
    arrowColor: 'text-red-300',
    percent: '4.3%',
    desc: 'Up from yesterday'
  },
  {
    header: 'Total Pending',
    number: '2040',
    icon: <History size={30} />,
    iconColor: 'text-red-600',
    iconBgColor: 'bg-red-300/40',
    arrow: <TrendingUp size={12} />,
    arrowColor: 'text-green-300',
    percent: '1.8%',
    desc: 'Up from yesterday'
  }
]
const Dashboard = () => {
  return (
    <div>
      <h1 className="text-2xl mb-2 font-semibold text-black">Dashboard</h1>
      <div className="columns-1 md:columns-2 space-y-2 lg:columns-4 gap-5">
        {
          information.map((data, index) => (
            <div key={index} className="bg-white rounded-2xl p-2 lg:p-6">
              <div className="flex justify-between">
                <div>
                  <p className="text-black/40">{data.header}</p>
                  <p className="text-black text-lg font-bold">{data.number}</p>
                </div>
                <div className={`${data.iconColor} ${data.iconBgColor} p-2 rounded-full`}>
                  {data.icon}
                </div>
              </div>
              <div className="flex gap-1 mt-5">
                <i className={`${data.arrowColor}`}>{data.arrow}</i>
                <p className="text-black/40 text-xs w-full">
                  <span className={`${data.arrowColor}`}>{data.percent}</span> {data.desc}
                </p>
              </div>
            </div>
          ))
        }
      </div>
      <GridDemo />
    </div>
  )
}

export default Dashboard