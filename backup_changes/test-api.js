const http = require("http");

const payload = {
  id: "demo-prop-admin",
  email: "manager@grandpalace.com",
  role: "PROPERTY_ADMIN",
  organizationId: "cmpm89nt70000hw0gbhr3iy9q",
  propertyId: "cmpm89nth0002hw0gij72xf28"
};

const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6ImRlbW8tcHJvcC1hZG1pbiIsImVtYWlsIjoibWFuYWdlckBncmFuZHBhbGFjZS5jb20iLCJyb2xlIjoiUFJPUEVSVFlfQURNSU4iLCJvcmdhbml6YXRpb25JZCI6ImNtcG04OW50NzAwMDBodzBnYmhyM2l5OXEiLCJwcm9wZXJ0eUlkIjoiY21wbTg5bnRoMDAwMmh3MGdpajcyeGYyOCIsImlhdCI6MTc3OTc3NjYwMSwiZXhwIjoxNzgwMzgxNDAxfQ.lCQZnNdcKaPblOwP7S-1dujNWIyPmWblHCkNIuZitt4";

const data = JSON.stringify({
  propertyId: "cmpm89nth0002hw0gij72xf28",
  role: "SPA_MANAGER",
  userId: "cmpmb23iy0001hwf4gkt7izmx",
  weekStartDate: "2026-05-25T00:00:00.000Z",
  selectedDays: [1, 2],
  startTime: "11:00",
  endTime: "11:01"
});

const req = http.request({
  hostname: 'localhost',
  port: 4000,
  path: '/api/v1/shifts/weekly',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  }
}, (res) => {
  let body = '';
  res.on('data', d => body += d);
  res.on('end', () => console.log(res.statusCode, body));
});
req.write(data);
req.end();
