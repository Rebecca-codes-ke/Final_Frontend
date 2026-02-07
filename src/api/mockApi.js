// src/api/mockApi.js

const merchNames = ["Joy", "Bob", "Billiet", "Steve", "Ann"];

function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function money(min, max) {
  return rand(min, max) * 100;
}

export const mockApi = {
  async meSummary({ merchName, period }) {
    const sales_total = money(200, 800);
    const allowance_cost =
      period === "daily" ? 500 :
      period === "weekly" ? 2500 :
      10000;

    return {
      sales_total,
      allowance_cost,
      roi: allowance_cost ? sales_total / allowance_cost : 0,
      visited: rand(10, 25),
      converted: rand(1, 8),
    };
  },

  async meSales({ merchName }) {
    return Array.from({ length: rand(3, 8) }).map((_, i) => ({
      id: i + 1,
      store_name: `${merchName} Store ${i + 1}`,
      amount: money(10, 70),
      payment_status: rand(0, 1) ? "paid" : "pending",
      delivery_notes: "Deliver next route",
    }));
  },

  async meCreateSale({ merchName, payload }) {
    return { id: Date.now(), merchName, ...payload };
  },

  async meCreateDailyReport({ merchName, payload }) {
    return { id: Date.now(), merchName, ...payload };
  },

  async meDailyReports({ merchName }) {
    return [
      {
        id: 1,
        date: new Date().toISOString().slice(0, 10),
        stores_visited: "Visited Store A, Store B",
        contacts: "Manager 0712345678",
        remarks: "Follow up next week",
      },
    ];
  },

  async adminAnalytics({ period }) {
    return merchNames.map((name) => ({
      name,
      sales_total: money(300, 900),
      allowance_cost:
        period === "daily" ? 500 :
        period === "weekly" ? 2500 :
        10000,
      roi: rand(1, 4),
    }));
  },

  async adminDailyReports() {
    return merchNames.map((name) => ({
      merchName: name,
      date: new Date().toISOString().slice(0, 10),
      stores_visited: "Store X, Store Y",
      contacts: "0722000000",
      remarks: "Good response",
    }));
  },
};
