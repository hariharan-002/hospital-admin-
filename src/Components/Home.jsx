import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Chart from 'chart.js';
import ReactApexChart from 'react-apexcharts';
import { BarChart } from '@mui/x-charts/BarChart';



function Home() {
  const [userData, setUserData] = useState({});
  const location = useLocation();

  useEffect(() => {
    const user = location.state?.user;
    if (user) {
      setUserData(user);
    }
  }, [location.state]);


  return (

    <div className="dashboard-container">
      <nav className="nav-bar">
        {userData.name && <h1 className='welcome-user'>Welcome, {userData.name}</h1>}

        {userData.weeklyData && Object.entries(userData.weeklyData).map(([name]) => (
          <ul key={name}>
            <li>{name}</li>

          </ul>
        ))}


      </nav>

      <div className="content">
        {userData.widgets && userData.widgets.map((widget, index) => {
          switch (widget.type) {
            case 'table':
              return <TableWidget key={index} title={widget.title} data={widget.data} user={userData} />;
            case 'chart':
              return <ChartWidget key={index} title={widget.title} data={widget.data} />;

            default:
              return null;
          }
        })}
        {userData.weeklyData && (
          <>
            <ApexChart sleepHours={userData.weeklyData.sleepHours} />
            <HorizontalBars bloodPressure={userData.weeklyData.bloodPressure} />
          </>
        )}
      </div>
    </div>
  );
}

function ChartWidget({ title, data }) {
  const chartRef = React.createRef();

  useEffect(() => {
    const ctx = chartRef.current.getContext('2d');
    new Chart(ctx, {
      type: 'line',
      data: data,
      options: {}
    });
  }, [chartRef, data]);

  return (
    <div className="canvas">
      <h2>{title}</h2>
      <canvas ref={chartRef}></canvas>
    </div>
  );
}
function TableWidget({ title, data, user }) {
  return (
    <div className="table-container">
      <div className='user-detail'>
        <h2>{user.name}'s Weekly Data</h2>
      </div>
      <h3>{title}</h3>
      <table>
        <thead>
          <tr>
            <th>S.no</th>
            <th>Name</th>
            <th>Steps</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}



function ApexChart({ sleepHours }) {
  if (!sleepHours || Object.keys(sleepHours).length === 0) {
    return <div>No sleep hours data available</div>;
  }

  const seriesData = [
    {
      name: 'Sleep Hours',
      data: Object.entries(sleepHours).map(([day, hours]) => ({ x: day, y: hours }))
    }
  ];

  const options = {
    chart: {
      height: 350,
      type: 'bar',
      zoom: { enabled: false }
    },
    xaxis: {
      type: 'category',
      title: {
        text: 'Day of the Week'
      }
    },
    yaxis: {
      title: {
        text: 'Sleep Hours'
      }
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: '50%'
      }
    },
    dataLabels: {
      enabled: true,
      formatter: function (val) {
        return val + " hrs";
      }
    },
    title: {
      text: 'Weekly Sleep Hours',
      align: 'center'
    }
  };

  return (
    <div id="chart" className='apex-chart'>
      <ReactApexChart options={options} series={seriesData} type="bar" height={350} />
    </div>
  );
}

const chartSetting = {
  xAxis: [
    {
      label: 'Days',
    },
  ],
  width: 500,
  height: 400,
};

const valueFormatter = (value) => `${value} mm Hg`;

function HorizontalBars({ bloodPressure }) {
  if (!bloodPressure || Object.keys(bloodPressure).length === 0) {
    return <div>No blood pressure data available</div>;
  }

  const dataset = Object.entries(bloodPressure).map(([day, rate]) => ({ day, rate }));

  return (
    <div className='formater-container'>
      <BarChart
        dataset={dataset}
        yAxis={[{ scaleType: 'band', dataKey: 'day' }]}
        series={[{ dataKey: 'rate', label: 'Blood pressure ', valueFormatter }]}
        layout="horizontal"
        {...chartSetting}

      />
    </div>
  );
}

export default Home;
