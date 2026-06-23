import express from express;
const app = express();

app.use(express.json());

function fakeTask(name, delay, shouldFail = false) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) reject(new Error(`${name} failed`));
      else resolve({ name, result: "success" });
    }, delay);
  });
}

// Scenario 1 — Promise.all — Student Dashboard
app.get("/dashboard", async (req, res) => {
  try {
    const [profile, courses, notifications] = await Promise.all([
      fakeTask("Student Profile", 300),
      fakeTask("Enrolled Courses", 500),
      fakeTask("Notifications", 200),
    ]);

    res.json({ success: true, dashboard: { profile, courses, notifications } });
  } catch (error) {
    // Koi ek bhi fail hua to yahan aa jayenge
    res.status(500).json({ success: false, error: error.message });
  }
});

// Scenario 2 — Promise.race — Nearest Food Delivery Driver
app.get("/assign-driver", async (req, res) => {
  try {
    const firstToRespond = await Promise.race([
      fakeTask("Driver Asad", 800),
      fakeTask("Driver Bilal", 300),   // ye sabse pehle respond karega
      fakeTask("Driver Kamran", 600),
    ]);

    res.json({ success: true, assigned: firstToRespond });
  } catch (error) {
    res.status(503).json({ success: false, error: error.message });
  }
});

// Scenario 3 — Promise.any — Video Streaming
app.get("/play-video", async (req, res) => {
  try {
    const fastestServer = await Promise.any([
      fakeTask("Server Alpha", 300, true),  // ye down hai
      fakeTask("Server Beta",  700),         // ye chal raha hai — pehla success
      fakeTask("Server Gamma", 200, true),  // ye bhi down hai
    ]);

    res.json({ success: true, streamingFrom: fastestServer });
  } catch {
    res.status(503).json({ success: false, error: "All servers are down" });
  }
});

// Scenario 4 — Promise.allSettled — System Health Check
const serviceNames = ["Auth Service", "Payment Service", "Email Service", "Notification Service"];

app.get("/health-check", async (req, res) => {
  const results = await Promise.allSettled([
    fakeTask("Auth Service",         100),
    fakeTask("Payment Service",      300, true),  // ye fail hai
    fakeTask("Email Service",        200),
    fakeTask("Notification Service", 150, true),  // ye bhi fail hai
  ]);

  const report = results.map((result, index) => {
    if (result.status === "fulfilled") {
      return { service: serviceNames[index], healthy: true };
    } else {
      return { service: serviceNames[index], healthy: false, reason: result.reason.message };
    }
  });

  res.json({ report });
});

// Scenario 5 — Promise.allSettled — E-Commerce Checkout
const checkoutSteps = ["Inventory Check", "Payment Processing", "Invoice Generation", "Confirmation Email"];

app.post("/checkout", async (req, res) => {
  const { orderId } = req.body;

  // orderId na bheja ho to direct error return karo.
  if (!orderId) {
    return res.status(400).json({ success: false, error: "orderId is required" });
  }

  const results = await Promise.allSettled([
    fakeTask("Inventory Check",    400),
    fakeTask("Payment Processing", 600, true),  // payment fail
    fakeTask("Invoice Generation", 300),
    fakeTask("Confirmation Email", 500, true),  // email fail
  ]);

  const report = results.map((result, index) => ({
    step:   checkoutSteps[index],
    status: result.status === "fulfilled" ? "SUCCESS" : "FAILED",
    detail: result.status === "fulfilled" ? result.value : result.reason.message,
  }));

  const passed = report.filter((r) => r.status === "SUCCESS").length;

  res.json({
    orderId,
    summary: `${passed} of ${report.length} steps passed`,
    report,
  });
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
