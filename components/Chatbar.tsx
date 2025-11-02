'use client'

import { LineChart } from '@mui/x-charts/LineChart';
import { XAxis } from '@mui/x-charts/models';
import {
  dateAxisFormatter,
  percentageFormatter,
  usUnemploymentRate,
} from '../app/_lib/dataset/usUnemploymentRate';
const xAxis: XAxis<'time'>[] = [
  {
    dataKey: 'date',
    scaleType: 'time',
    valueFormatter: dateAxisFormatter,
  },
];
const yAxis = [
  {
    valueFormatter: percentageFormatter,
  },
];
const series = [
  {
    dataKey: 'rate',
    showMark: false,
    valueFormatter: percentageFormatter,
  },
];
export default function GridDemo() {
  return (
    <div className='max-md:h-[300px] h-[450px] mt-5'>
      <LineChart
        dataset={usUnemploymentRate}
        xAxis={xAxis}
        yAxis={yAxis}
        series={series}
        grid={{ vertical: true, horizontal: true }}
        />
    </div>
  );
}
