import { Layout, Modal, Form, Input, Button as AntButton, Space as AntSpace, Typography as AntTypography } from 'antd';
import { Navigate, Outlet, Route, Routes } from 'react-router-dom';
import './App.css';
import Footer from './components/Footer.jsx';
import Header from './components/Header.jsx';
import { useApp } from './context/AppContext.jsx';
import AuthPage from './pages/AuthPage.jsx';
import ChatDemoPage from './pages/ChatDemoPage.jsx';
import AiChatPage from './pages/AiChatPage.jsx';
import LandingPage from './pages/LandingPage.jsx';
import ParentDashboard from './pages/ParentDashboard.jsx';
import ReportPrintPage from './pages/ReportPrintPage.jsx';
import RoadmapPage from './pages/RoadmapPage.jsx';
import StudentDashboard from './pages/StudentDashboard.jsx';
import TakeTestPage from './pages/TakeTestPage.jsx';
import TestResultPage from './pages/TestResultPage.jsx';
import UniversitiesPage from './pages/UniversitiesPage.jsx';
import { MailOutlined, PhoneOutlined, UserOutlined } from '@ant-design/icons';

// Imports cho các trang tĩnh từ Footer
import FaqPage from './pages/FaqPage.jsx';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage.jsx';
import TermsOfServicePage from './pages/TermsOfServicePage.jsx';

// *** ĐÃ THÊM: Import ProfilePage ***
import ProfilePage from './pages/ProfilePage.jsx';

const { Content } = Layout;
const { Title: AntTitle, Paragraph: AntParagraph } = AntTypography;

// --- Components defined within App.jsx ---

const ProtectedRoute = ({ allowedRoles, children }) => {
  const { currentUser } = useApp(); // Uses the hook correctly

  console.log("ProtectedRoute Check:", { currentUser, allowedRoles }); // Add log

  if (!currentUser) {
    console.log("ProtectedRoute: No user, redirecting to /auth");
    return <Navigate to="/auth" replace />;
  }
  if (allowedRoles && !allowedRoles.includes(currentUser.role)) {
     console.log(`ProtectedRoute: Role mismatch (User: ${currentUser.role}, Allowed: ${allowedRoles}), redirecting to /`);
    return <Navigate to="/" replace />;
  }
  return children;
};

const MainLayout = () => {
  // Uses the hook correctly - assuming context provides these
  const { isContactModalOpen, closeContactModal, openContactModal } = useApp();
  const [form] = Form.useForm();

  const onFinishContact = (values) => {
    console.log('Contact form submitted: ', values);
    console.log('Tin nhắn của bạn đã được gửi (demo)!'); // Use console.log instead
    form.resetFields();
    closeContactModal();
  };

  // Add error handling for context values, although unlikely needed if Provider wraps correctly
  if (typeof openContactModal !== 'function' || typeof closeContactModal !== 'function') {
     console.error("Context functions (open/closeContactModal) not found in MainLayout!");
  }

  return (
    <Layout className="min-h-screen bg-white">
      <Header />
      <Content>
        <Outlet />
      </Content>
      <Footer />

      {/* Contact Form Modal */}
      <Modal
        title={
          <AntTitle level={3} className="!text-2xl !font-bold !text-gray-900 !mb-1 text-center">
            Kết nối với EduPath
          </AntTitle>
        }
        open={isContactModalOpen}
        onCancel={closeContactModal}
        footer={null}
        centered
        width={600}
      >
        <AntParagraph className="!text-base !text-gray-600 text-center mb-8">
          Để lại thông tin để nhận tư vấn hoặc giải đáp thắc mắc về lộ trình học tập và hướng nghiệp.
        </AntParagraph>
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinishContact}
          requiredMark={false}
          className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-1"
        >
          <Form.Item
            name="fullName"
            label="Họ và tên"
            rules={[{ required: true, message: 'Vui lòng nhập họ tên' }]}
          >
            <Input
              size="large"
              placeholder="Nguyễn Văn A"
              prefix={<UserOutlined className="text-gray-400" />}
              className="h-12 rounded-lg"
            />
          </Form.Item>
          <Form.Item
            name="phone"
            label="Số điện thoại"
            rules={[{ required: true, message: 'Vui lòng nhập số điện thoại' }]}
          >
            <Input
              size="large"
              placeholder="09xxxxxxxx"
              prefix={<PhoneOutlined className="text-gray-400" />}
              className="h-12 rounded-lg"
            />
          </Form.Item>
          <Form.Item
            name="email"
            label="Email"
            rules={[{ type: 'email', message: 'Email không hợp lệ' }]}
            className="md:col-span-2"
          >
            <Input
              size="large"
              placeholder="email@example.com"
              prefix={<MailOutlined className="text-gray-400" />}
              className="h-12 rounded-lg"
            />
          </Form.Item>
          <Form.Item
            name="message"
            label="Lời nhắn"
            className="md:col-span-2"
          >
            <Input.TextArea
              rows={3}
              placeholder="Nội dung bạn muốn trao đổi..."
              className="rounded-lg"
            />
          </Form.Item>
          <Form.Item className="md:col-span-2 mt-4 text-center">
            <AntButton
              type="primary"
              htmlType="submit"
              size="large"
              className="h-12 px-10 text-base bg-green-600 text-white border-none hover:!bg-green-700 rounded-lg font-semibold"
            >
              Gửi thông tin
            </AntButton>
          </Form.Item>
        </Form>
      </Modal>
    </Layout>
  );
};

// --- Main App Component ---

const App = () => (
  <Routes>
    <Route element={<MainLayout />}>
      {/* Public Routes */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/auth" element={<AuthPage />} />

      {/* Routes cho các trang tĩnh từ Footer */}
      <Route path="/faq" element={<FaqPage />} />
      <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
      <Route path="/terms-of-service" element={<TermsOfServicePage />} />


      {/* Student Routes */}
      <Route
        path="/student"
        element={
          <ProtectedRoute allowedRoles={['student']}>
            <StudentDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/take-test"
        element={
          <ProtectedRoute allowedRoles={['student']}>
            <TakeTestPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/test-result"
        element={
          <ProtectedRoute allowedRoles={['student']}>
            <TestResultPage />
          </ProtectedRoute>
        }
      />
       <Route
        path="/roadmap"
        element={
          <ProtectedRoute allowedRoles={['student']}>
            <RoadmapPage />
          </ProtectedRoute>
        }
      />
      
      {/* *** ĐÃ THÊM: Route cho trang Profile *** */}
      <Route
        path="/profile"
        element={
          <ProtectedRoute allowedRoles={['student']}>
            <ProfilePage />
          </ProtectedRoute>
        }
      />

      {/* Parent Routes */}
      <Route
        path="/parent"
        element={
          <ProtectedRoute allowedRoles={['parent']}>
            <ParentDashboard />
          </ProtectedRoute>
        }
      />

       {/* Shared/Multi-role Routes */}
       <Route
        path="/universities"
        element={
          <ProtectedRoute allowedRoles={['student', 'parent']}>
            <UniversitiesPage />
          </ProtectedRoute>
        }
      />
       <Route
        path="/chat" // Assuming ChatDemoPage is meant for this route
        element={
          <ProtectedRoute allowedRoles={['student', 'parent', 'advisor']}>
            <ChatDemoPage />
          </ProtectedRoute>
        }
      />
        <Route
        path="/ai-coach" // Assuming AiChatPage is meant for this route
        element={
          <ProtectedRoute allowedRoles={['student', 'parent', 'advisor']}>
            <AiChatPage />
          </ProtectedRoute>
        }
      />
    </Route>

    {/* Routes outside MainLayout (e.g., print view) */}
    <Route path="/report" element={<ReportPrintPage />} />

    {/* Catch-all */}
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

export default App;