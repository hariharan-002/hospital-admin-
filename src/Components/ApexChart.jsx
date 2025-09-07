
import ReactApexChart from 'react-apexcharts';
import React from 'react';


function ApexChart({ data }) {
    const seriesData = [
      {
        name: 'Sleep Hours',
        data: Object.entries(data.sleepHours).map(([day, hours]) => ({ x: day, y: hours }))
      }
    ];
  
    const options = {
      chart: {
        height: 350,
        type: 'rangeBar',
        zoom: { enabled: false }
      },
      xaxis: {
        type: 'category'
      }
    };
  
    return (
      <div id="chart">
        <ReactApexChart options={options} series={seriesData} type="rangeBar" height={350} />
      </div>
    );
  }
  export default ApexChart