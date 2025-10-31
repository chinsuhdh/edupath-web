// src/pages/AuthPage.jsx
// (Corrected Syntax Errors)

import { Alert, Button, Card, Form, Input, Select, Space, Tabs, Typography } from 'antd';
import {
  UserOutlined,
  LockOutlined,
  MailOutlined,
  PhoneOutlined,
  BookOutlined,
  TeamOutlined,
  ArrowRightOutlined,
  BulbOutlined,
  HomeOutlined,
  AimOutlined,
} from '@ant-design/icons';
import { useState, useEffect } from 'react'; // Import useEffect
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
const { Title, Paragraph, Text } = Typography;
const { Option } = Select; // Option might not be needed if using `options` prop in Select

// Danh sách tính năng
const features = [
  { icon: <BulbOutlined className="text-2xl text-green-600" />, title: 'Test thông minh', desc: 'RIASEC, MBTI, MAPP và nhiều hơn nữa' },
  { icon: <BookOutlined className="text-2xl text-green-600" />, title: 'Gợi ý ngành học', desc: 'Dựa trên kết quả test cá nhân' },
  { icon: <HomeOutlined className="text-2xl text-green-600" />, title: 'Bản đồ trường', desc: 'Tìm trường phù hợp với điểm số' },
  { icon: <TeamOutlined className="text-2xl text-green-600" />, title: 'Kết nối gia đình', desc: 'Phụ huynh theo dõi tiến độ' },
];

const AuthPage = () => {
  const { login, register, currentUser } = useApp();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const defaultRole = searchParams.get('role') || 'student';

  useEffect(() => {
    if (currentUser) {
      console.log("currentUser updated, navigating...", currentUser);
      const destination = currentUser.role === 'parent' ? '/parent' : '/student';
      navigate(destination, { replace: true });
    }
  }, [currentUser, navigate]);

  const handleLogin = async (values) => {
    setLoading(true);
    setError('');
    console.log("Attempting login with values:", values);
    try {
      if (typeof login !== 'function') {
        console.error("Login failed: 'login' function not found!");
        setError("Lỗi cấu hình: Hàm login không tồn tại.");
        setLoading(false);
        return;
      }
      const result = await login(values.email, values.password);
      if (!result?.ok) {
         setError(result?.message || 'Đăng nhập thất bại.');
         setLoading(false); // Stop loading only if login fails explicitly
      }
      // Don't set loading false on success here; useEffect will navigate
    } catch (err) {
      console.error("Error during login:", err);
      setError(err.message || 'Có lỗi không mong muốn xảy ra khi đăng nhập.');
      setLoading(false); // Stop loading on catch
    }
    // Removed finally block that might prematurely set loading to false
  };

  const handleRegister = async (values) => {
    setLoading(true);
    setError('');
     console.log("Attempting register with values:", values);
    try {
      if (typeof register !== 'function') {
        console.error("Register failed: 'register' function not found!");
        setError("Lỗi cấu hình: Chức năng đăng ký chưa sẵn sàng.");
        setLoading(false);
        return;
      }
      const result = await register({
        ...values,
        role: values.role || 'student',
      });
      if (!result?.ok) {
         setError(result?.message || 'Đăng ký thất bại.');
         setLoading(false); // Stop loading only if register fails explicitly
      }
      // Don't set loading false on success here; useEffect will navigate
    } catch (err) {
       console.error("Error during register:", err);
      setError(err.message || 'Có lỗi không mong muốn xảy ra khi đăng ký.');
      setLoading(false); // Stop loading on catch
    }
    // Removed finally block
  };

  const roleOptions = [
    { value: 'student', label: 'Học sinh', icon: <BookOutlined className="text-green-500" />, description: 'Khám phá bản thân và lập kế hoạch tương lai'},
    { value: 'parent', label: 'Phụ huynh', icon: <TeamOutlined className="text-green-500" />, description: 'Theo dõi tiến độ học tập của con'},
    { value: 'advisor', label: 'Cố vấn', icon: <UserOutlined className="text-green-500" />, description: 'Hỗ trợ học sinh trong quá trình hướng nghiệp'},
  ];

  return (
    <div className="mx-auto w-full max-w-6xl py-10 px-4">
       <div className="text-center mb-8">
         <Title level={1} className="!text-4xl !font-bold !text-gray-900 !mb-4">
           Chào mừng đến với EduPath
         </Title>
         <Paragraph className="!text-xl !text-gray-600 max-w-2xl mx-auto">
           Hệ thống hướng nghiệp thông minh giúp học sinh khám phá tiềm năng và lập kế hoạch tương lai
         </Paragraph>
       </div>

       <div className="grid lg:grid-cols-2 gap-8">
         <div className="space-y-6">
           <Card className="shadow-lg border-0 h-full">
            <div className="text-center mb-6">
               <div className="flex justify-center mb-4">
                 <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600 text-3xl">
                   <AimOutlined />
                 </div>
               </div>
               <Title level={3} className="!text-2xl !font-bold !text-gray-900 !mb-2">
                 Tại sao chọn EduPath?
               </Title>
             </div>
             <div className="space-y-4">
               {features.map((item) => (
                 <div key={item.title} className="flex items-start gap-4 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                   <div className="flex-shrink-0 w-8 text-center pt-1">{item.icon}</div>
                   <div>
                     <Text strong className="text-gray-900">{item.title}</Text>
                     <Paragraph className="text-sm text-gray-600 mb-0">{item.desc}</Paragraph>
                   </div>
                 </div>
               ))}
             </div>
           </Card>
         </div>

         <Card className="shadow-2xl border-0">
           <Tabs
             defaultActiveKey="login"
             centered
             size="large"
             items={[
               {
                 key: 'login',
                 label: 'Đăng nhập',
                 children: (
                  <div className="space-y-6 pt-4">
                    <div className="text-center">
                      <Title level={3} className="!text-2xl !font-bold !text-gray-900 !mb-2">
                        Đăng nhập
                      </Title>
                      <Paragraph className="!text-gray-600">
                        Chào mừng bạn quay trở lại
                      </Paragraph>
                    </div>
                    {error && (
                      <Alert
                        message={error}
                        type="error"
                        showIcon
                        closable
                        onClose={() => setError('')}
                        className="rounded-lg"
                      />
                    )}
                    <Form
                      layout="vertical"
                      onFinish={handleLogin}
                      requiredMark={false}
                      className="space-y-4" // Use space-y for consistent vertical spacing
                    >
                      <Form.Item
                        name="email"
                        label="Email"
                        rules={[
                          { required: true, message: 'Vui lòng nhập email' },
                          { type: 'email', message: 'Email không hợp lệ' },
                        ]}
                      >
                        <Input
                          size="large"
                          prefix={<MailOutlined className="text-gray-400" />}
                          placeholder="Nhập email của bạn"
                          className="h-12 rounded-lg"
                        />
                      </Form.Item>
                      <Form.Item
                        name="password"
                        label="Mật khẩu"
                        rules={[
                          { required: true, message: 'Vui lòng nhập mật khẩu' },
                          { min: 6, message: 'Mật khẩu phải có ít nhất 6 ký tự' },
                        ]}
                      >
                        <Input.Password
                          size="large"
                          prefix={<LockOutlined className="text-gray-400" />}
                          placeholder="Nhập mật khẩu"
                          className="h-12 rounded-lg"
                        />
                      </Form.Item>
                      <Form.Item>
                        <Button
                          type="primary"
                          htmlType="submit"
                          size="large"
                          loading={loading}
                          className="w-full h-12 text-lg font-semibold !bg-green-600 hover:!bg-green-700 rounded-lg"
                          icon={<ArrowRightOutlined />}
                        >
                          Đăng nhập
                        </Button>
                      </Form.Item>
                    </Form>
                  </div> // Added missing closing div
                 ),
               },
               {
                 key: 'register',
                 label: 'Đăng ký',
                 children: (
                  <div className="space-y-6 pt-4">
                    <div className="text-center">
                      <Title level={3} className="!text-2xl !font-bold !text-gray-900 !mb-2">
                        Đăng ký tài khoản
                      </Title>
                      <Paragraph className="!text-gray-600">
                        Tạo tài khoản để bắt đầu hành trình
                      </Paragraph>
                    </div>
                    {error && (
                      <Alert
                        message={error}
                        type="error"
                        showIcon
                        closable
                        onClose={() => setError('')}
                        className="rounded-lg"
                      />
                    )}
                    <Form
                      layout="vertical"
                      onFinish={handleRegister}
                      requiredMark={false}
                      className="space-y-1" // Reduced space for registration form items
                      initialValues={{ role: defaultRole }}
                    >
                      <Form.Item
                        name="fullName"
                        label="Họ và tên"
                        rules={[{ required: true, message: 'Vui lòng nhập họ tên' }]}
                        className="mb-3"
                      >
                        <Input
                          size="large"
                          prefix={<UserOutlined className="text-gray-400" />}
                          placeholder="Nhập họ và tên"
                          className="h-12 rounded-lg"
                        />
                      </Form.Item>
                      <Form.Item
                        name="email"
                        label="Email"
                        rules={[
                          { required: true, message: 'Vui lòng nhập email' },
                          { type: 'email', message: 'Email không hợp lệ' },
                        ]}
                        className="mb-3"
                      >
                        <Input
                          size="large"
                          prefix={<MailOutlined className="text-gray-400" />}
                          placeholder="Nhập email của bạn"
                          className="h-12 rounded-lg"
                        />
                      </Form.Item>
                      <Form.Item
                        name="phone"
                        label="Số điện thoại"
                        rules={[
                          { required: true, message: 'Vui lòng nhập số điện thoại' },
                          { pattern: /^[0-9]{10,11}$/, message: 'Số điện thoại không hợp lệ' },
                        ]}
                        className="mb-3"
                      >
                        <Input
                          size="large"
                          prefix={<PhoneOutlined className="text-gray-400" />}
                          placeholder="Nhập số điện thoại"
                          className="h-12 rounded-lg"
                        />
                      </Form.Item>
                      <Form.Item
                        name="role"
                        label="Loại tài khoản"
                        rules={[{ required: true, message: 'Vui lòng chọn loại tài khoản' }]}
                        className="mb-3"
                      >
                        <Select
                          size="large"
                          placeholder="Chọn loại tài khoản"
                          style={{ width: '100%', height: '48px' }} // Ensure select height matches inputs
                          className="rounded-lg" // Apply consistent rounding
                          getPopupContainer={triggerNode => triggerNode.parentNode}
                          optionRender={(option) => (
                            <div className="flex items-center gap-3 py-2 px-3">
                              {option.data.icon}
                              <div>
                                <div className="font-medium">{option.label}</div>
                                <div className="text-sm text-gray-500">{option.data.description}</div>
                              </div>
                            </div>
                          )}
                          options={roleOptions.map(opt => ({
                            value: opt.value,
                            label: opt.label,
                            icon: opt.icon, // Pass icon and description for optionRender
                            description: opt.description
                          }))}
                        />
                      </Form.Item>
                      <Form.Item
                        name="password"
                        label="Mật khẩu"
                        rules={[
                          { required: true, message: 'Vui lòng nhập mật khẩu' },
                          { min: 6, message: 'Mật khẩu phải có ít nhất 6 ký tự' },
                        ]}
                        className="mb-3"
                      >
                        <Input.Password
                          size="large"
                          prefix={<LockOutlined className="text-gray-400" />}
                          placeholder="Nhập mật khẩu"
                          className="h-12 rounded-lg"
                        />
                      </Form.Item>
                      <Form.Item
                        name="confirmPassword"
                        label="Xác nhận mật khẩu"
                        dependencies={['password']}
                        rules={[
                          { required: true, message: 'Vui lòng xác nhận mật khẩu' },
                          ({ getFieldValue }) => ({
                            validator(_, value) {
                              if (!value || getFieldValue('password') === value) {
                                return Promise.resolve();
                              }
                              return Promise.reject(new Error('Mật khẩu xác nhận không khớp'));
                            },
                          }),
                        ]}
                        className="mb-4" // Slightly more margin before button
                      >
                        <Input.Password
                          size="large"
                          prefix={<LockOutlined className="text-gray-400" />}
                          placeholder="Nhập lại mật khẩu"
                          className="h-12 rounded-lg"
                        />
                      </Form.Item>
                      <Form.Item>
                        <Button
                          type="primary"
                          htmlType="submit"
                          size="large"
                          loading={loading}
                          className="w-full h-12 text-lg font-semibold !bg-green-600 hover:!bg-green-700 rounded-lg"
                          icon={<ArrowRightOutlined />}
                        >
                          Đăng ký
                        </Button>
                      </Form.Item>
                    </Form>
                  </div> // Added missing closing div
                 ),
               },
             ]}
           />
         </Card>
       </div>
    </div>
  );
};

export default AuthPage;