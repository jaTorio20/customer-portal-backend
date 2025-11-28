const axios = require("axios");

const baseURL = "https://api.servicem8.com/api";

const auth = {
  username: process.env.SM8_KEY,
  password: "x"
};

module.exports = {
  async getBookings() {
    const res = await axios.get(`${baseURL}/job.json`, { auth });
    return res.data;
  },

  async getBooking(id) {
    const res = await axios.get(`${baseURL}/job/${id}.json`, { auth });
    return res.data;
  },

  async getAttachments(jobId) {
    const res = await axios.get(`${baseURL}/attachment.json`, {
      auth,
      params: { job_id: jobId }
    });
    return res.data;
  }
};
