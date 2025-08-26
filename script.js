
 const homeBtn = document.getElementById("homeBtn");

const learnBtn = document.getElementById("learn-tab");

const clientBtn = document.getElementById("client-tab");

const dashboard = document.getElementById("dashboard");

const learnScreen = document.getElementById("learn-screen");

const clientScreen = document.getElementById("client-profile");

window.addEventListener("DOMContentLoaded", () => {
  dashboard.style.display = "block";
  learnScreen.classList.add("hidden");
  clientProfile.classList.add("hidden");
  homeBtn.classList.add("active");
});
// Sidebar toggle behavior

function hideAll() {

  dashboard.style.display = "none";

  learnScreen.classList.add("hidden");

  clientScreen.classList.add("hidden");

  document.querySelectorAll(".sidebar li").forEach(li => li.classList.remove("active"));

}

homeBtn.addEventListener("click", () => {

  hideAll();

  dashboard.style.display = "block";

  homeBtn.classList.add("active");

});

learnBtn.addEventListener("click", () => {

  hideAll();

  learnScreen.classList.remove("hidden");

  learnBtn.classList.add("active");

});

clientBtn.addEventListener("click", () => {

  hideAll();

  clientScreen.classList.remove("hidden");

  clientBtn.classList.add("active");

});

// Shell Sales Breakdown Pie Chart

const ctx = document.getElementById('salesPieChart').getContext('2d');

new Chart(ctx, {

  type: 'pie',

  data: {

    labels: ['Fuels', 'Lubricants', 'EV Infrastructure', 'Renewables', 'Others'],

    datasets: [{

      data: [40, 25, 15, 10, 10], // You can update these values

      backgroundColor: [

        '#ffcc00',

        '#e60000',

        '#0099cc',

        '#66cc66',

        '#999999'

      ],

      borderWidth: 1

    }]

  },

  options: {
  responsive: true,
  plugins: {
    legend: {
      display: false // Disable default legend
    },
    tooltip: {
      callbacks: {
        label: function(context) {
          const label = context.label || '';
          const value = context.raw || 0;
          return `${label}: ${value}%`;
        }
      }
    }
  }
}
});
const revenueCtx = document.getElementById('revenueLineChart');
if (revenueCtx) {
  new Chart(revenueCtx, {
    type: 'line',
    data: {
      labels: ['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
      datasets: [
        {
          label: 'Projected Revenue',
          data: [120000, 135000, 150000, 160000, 170000, 180000],
          borderColor: '#ffa500',
          backgroundColor: 'rgba(255, 165, 0, 0.1)',
          tension: 0.3,
          fill: true
        },
        {
          label: 'Current Revenue',
          data: [110000, 125000, 140000, 158000, 165000, 178000],
          borderColor: '#0066cc',
          backgroundColor: 'rgba(0, 102, 204, 0.1)',
          tension: 0.3,
          fill: true
        }
      ]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          position: 'top'
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              const value = context.parsed.y.toLocaleString("en-IN");
              return `${context.dataset.label}: ₹${value}`;
            }
          }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          title: {
            display: true,
            text: 'Revenue (INR ₹)'
          }
        },
        x: {
          title: {
            display: true,
            text: 'Month'
          }
        }
      }
    }
  });
}