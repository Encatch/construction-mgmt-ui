
import './Dashboard.css';
import '../../ScreenHeader.css';
import React from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart, BarElement, CategoryScale, LinearScale, Title, Tooltip, Legend } from 'chart.js';
Chart.register(BarElement, CategoryScale, LinearScale, Title, Tooltip, Legend);


const Dashboard = ({ invoices }) => {
  const today = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  // Calculate stats
  const totalInvoices = invoices.length;
  const totalRevenue = invoices.reduce(
    (sum, inv) =>
      sum + (inv.items ? inv.items.reduce((t, item) => t + item.amount, 0) : 0),
    0
  );
  const pending = invoices.filter((inv) => inv.status === 'Pending').length;
  const overdue = invoices.filter((inv) => inv.status === 'Overdue').length;

  // Revenue chart data (by month)
  const revenueByMonth = {};
  invoices.forEach((inv) => {
    const month = inv.invoiceDetails?.date?.slice(0, 7) || 'Unknown';
    const amount = inv.items
      ? inv.items.reduce((t, item) => t + item.amount, 0)
      : 0;
    revenueByMonth[month] = (revenueByMonth[month] || 0) + amount;
  });
  const chartData = {
    labels: Object.keys(revenueByMonth),
    datasets: [
      {
        label: 'Revenue',
        data: Object.values(revenueByMonth),
        backgroundColor: '#4f8cff',
      },
    ],
  };

  // Recent invoices (last 5)
  const recentInvoices = [...invoices]
    .sort(
      (a, b) =>
        new Date(b.invoiceDetails?.date) - new Date(a.invoiceDetails?.date)
    )
    .slice(0, 5);

  return (
    <div className="dashboard">
      <div className="screen-header">
        <div className="header-left">
          <div className="screen-title">Dashboard</div>
          <div className="screen-date">{today}</div>
        </div>
        <button className="primary">New Invoice</button>
      </div>
      <div className="dashboard-stats">
        <div className="stat-box invoices">
          <span className="stat-icon">📄</span>
          <div className="stat-info">
            <span className="stat-label">Total Invoices</span>
            <span className="stat-value">{totalInvoices}</span>
          </div>
        </div>
        <div className="stat-box revenue">
          <span className="stat-icon">💰</span>
          <div className="stat-info">
            <span className="stat-label">Total Revenue</span>
            <span className="stat-value">${totalRevenue.toFixed(2)}</span>
          </div>
        </div>
        <div className="stat-box pending">
          <span className="stat-icon">⏳</span>
          <div className="stat-info">
            <span className="stat-label">Pending</span>
            <span className="stat-value">{pending}</span>
          </div>
        </div>
        <div className="stat-box overdue">
          <span className="stat-icon">⚠️</span>
          <div className="stat-info">
            <span className="stat-label">Overdue</span>
            <span className="stat-value">{overdue}</span>
          </div>
        </div>
      </div>
      <div className="dashboard-chart">
        <h3>Revenue Overview</h3>
        <Bar
          key={JSON.stringify(chartData)}
          data={chartData}
          options={{
            responsive: true,
            plugins: { legend: { display: false } },
          }}
        />
      </div>
      <div className="dashboard-recent">
        <h3>Recent Invoices</h3>
        <table className="recent-invoices-table">
          <thead>
            <tr>
              <th>Invoice #</th>
              <th>Date</th>
              <th>Client</th>
              <th>Status</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            {recentInvoices.map((inv) => (
              <tr key={inv.invoiceDetails?.number}>
                <td>{inv.invoiceDetails?.number}</td>
                <td>{inv.invoiceDetails?.date}</td>
                <td>{inv.to?.name}</td>
                <td>{inv.status || 'Paid'}</td>
                <td>
                  $
                  {inv.items
                    ? inv.items
                        .reduce((t, item) => t + item.amount, 0)
                        .toFixed(2)
                    : '0.00'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;
