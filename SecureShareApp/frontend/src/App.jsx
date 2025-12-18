import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";

import Landing from "./pages/Landing";
import LoginAdmin from "./pages/LoginAdmin";
import LoginUser from "./pages/LoginUser";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import UserDashboard from "./pages/UserDashboard";
import UserPlans from "./pages/UserPlans";
import Payment from "./pages/Payment";
import DocumentUpload from "./pages/DocumentUpload";
import DownloadLink from "./pages/DownloadLink";
import Users from "./pages/Users";
import UserAdd from "./pages/UserAdd";
import Plans from "./pages/Plans";
import PlanAdd from "./pages/PlanAdd";
import Subscriptions from "./pages/Subscriptions";
import Documents from "./pages/Documents";
import SharedLinks from "./pages/SharedLinks";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login-admin" element={<LoginAdmin />} />
        <Route path="/login-user" element={<LoginUser />} />
        <Route path="/register" element={<Register />} />
        <Route path="/user-dashboard" element={<UserDashboard />} />
        <Route path="/user-plans" element={<UserPlans />} />
        <Route path="/payment/:planId" element={<Payment />} />
        <Route path="/document-upload" element={<DocumentUpload />} />
        <Route path="/download/:token" element={<DownloadLink />} />
        <Route
          path="*"
          element={
            <div style={{
              display: "flex",
              height: "100vh",
              width: "100vw",
              margin: "0",
              padding: "0",
              overflow: "hidden",
            }}>
              <Sidebar />
              <main style={{
                flex: "1",
                overflowY: "auto",
                overflowX: "hidden",
                width: "calc(100vw - 260px)",
              }}>
                <Routes>
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/users" element={<Users />} />
                  <Route path="/users/add" element={<UserAdd />} />
                  <Route path="/plans" element={<Plans />} />
                  <Route path="/plans/add" element={<PlanAdd />} />
                  <Route path="/subscriptions" element={<Subscriptions />} />
                  <Route path="/documents" element={<Documents />} />
                  <Route path="/links" element={<SharedLinks />} />
                </Routes>
              </main>
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
