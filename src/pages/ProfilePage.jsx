// src/pages/ProfilePage.jsx
// Code này đã đúng, không cần sửa. Vấn đề là ở Local Storage.
import React, { useEffect, useState } from 'react';
import {
  Form,
  Input,
  Button,
  Select,
  Card,
  Typography,
  Spin,
  message,
  Avatar,
  Space,
  InputNumber
} from 'antd';
import { UserOutlined, BookOutlined, BarChartOutlined, SaveOutlined } from '@ant-design/icons';
// *** LƯU Ý: Đổi đường dẫn nếu bạn đã tách file context ***
// import { useApp } from '../context/useApp.jsx';
import { useApp } from '../context/AppContext.jsx';

const { Title, Text } = Typography;
const { Option } = Select;

export default function ProfilePage() {
  const { currentUser, findProfile, updateProfile } = useApp();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(true); // Start loading initially
  const [profileData, setProfileData] = useState(null);

  // Load profile data when component mounts or currentUser changes
  useEffect(() => {
    setLoading(true); // Set loading when effect runs
    console.log("ProfilePage useEffect running. currentUser:", currentUser);
    if (currentUser) {
      const profile = findProfile(currentUser.id);
      console.log("Profile found by findProfile:", profile);
      setProfileData(profile); // Set profileData regardless of whether it's null or not
      if (profile) {
        // Set initial form values from profile data
        form.setFieldsValue({
          fullName: currentUser.fullName, // Get full name from currentUser
          gradeLevel: profile.gradeLevel,
          stream: profile.stream,
          avgScore: profile.avgScore,
          interests: profile.interests || [], // Ensure interests is an array
        });
        console.log("Form fields set with profile data.");
      } else {
        console.warn("ProfilePage: Profile is null or undefined even though currentUser exists.");
         form.resetFields(); // Reset other fields
         form.setFieldsValue({ fullName: currentUser.fullName }); // Still show name if user exists
      }
    } else {
      console.log("ProfilePage useEffect: No currentUser.");
      setProfileData(null); // Clear profile if user logs out
      form.resetFields(); // Reset form if user logs out
    }
     setLoading(false); // Set loading to false after processing
  }, [currentUser, findProfile, form]); // Add form to dependencies

  const onFinish = async (values) => {
    if (!currentUser) {
      message.error('Bạn cần đăng nhập để cập nhật hồ sơ.');
      return;
    }
    setLoading(true);
    console.log('Form values submitted:', values);

    try {
      updateProfile(currentUser.id, (currentProfile) => ({
        ...currentProfile,
        gradeLevel: values.gradeLevel,
        stream: values.stream,
        avgScore: values.avgScore,
        interests: values.interests || [],
      }));

      message.success('Cập nhật hồ sơ thành công!');
      setProfileData(findProfile(currentUser.id));

    } catch (error) {
      console.error('Error updating profile:', error);
      message.error('Cập nhật hồ sơ thất bại. Vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
     return (
        <div className="flex justify-center items-center min-h-[300px]">
          <Spin size="large" tip="Đang tải hồ sơ..." />
        </div>
      );
  }

  if (!currentUser) {
    return (
       <div className="container mx-auto px-4 py-8 max-w-3xl">
          <Card>
            <Typography.Text>Vui lòng đăng nhập để xem hồ sơ.</Typography.Text>
          </Card>
       </div>
    );
  }

   if (!profileData) {
     console.error("ProfilePage rendering 'Not Found' message. profileData is:", profileData, "currentUser is:", currentUser);
     return (
       <div className="container mx-auto px-4 py-8 max-w-3xl">
         <Card>
            <Typography.Text>Không tìm thấy dữ liệu hồ sơ. Vui lòng thử đăng nhập lại hoặc liên hệ hỗ trợ.</Typography.Text>
          </Card>
        </div>
      );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <Card bordered={false} className="shadow-lg rounded-2xl overflow-hidden">
        <div className="bg-gradient-to-r from-blue-50 to-indigo-100 p-6">
            <Space direction="vertical" align="center" className="w-full">
               <Avatar
                size={100}
                src={currentUser.avatar || "https://api.dicebear.com/7.x/thumbs/svg?seed=Student"}
                icon={<UserOutlined />}
                className="ring-4 ring-white shadow-md"
              />
              <Title level={3} className="!mt-4 !mb-1 text-gray-800">{currentUser.fullName}</Title>
               <Text type="secondary">{currentUser.email}</Text>
            </Space>
        </div>

        <div className="p-6 md:p-8">
            <Title level={4} className="mb-6 border-b pb-2 text-gray-700">Thông tin học tập</Title>

            <Form
              form={form}
              layout="vertical"
              onFinish={onFinish}
            >
              <Form.Item name="fullName" label="Họ và tên">
                <Input prefix={<UserOutlined className="text-gray-400"/>} readOnly className="!bg-gray-100 rounded-md" />
              </Form.Item>

              <Form.Item
                name="gradeLevel"
                label="Khối lớp"
                rules={[{ required: true, message: 'Vui lòng chọn khối lớp' }]}
              >
                <Select placeholder="Chọn khối lớp" className="rounded-md">
                  <Option value="10">Lớp 10</Option>
                  <Option value="11">Lớp 11</Option>
                  <Option value="12">Lớp 12</Option>
                </Select>
              </Form.Item>

              <Form.Item
                name="stream"
                label="Khối thi chính"
                rules={[{ required: true, message: 'Vui lòng chọn khối thi' }]}
              >
                 <Select placeholder="Chọn khối thi chính" className="rounded-md">
                  <Option value="A00">A00 (Toán, Lý, Hóa)</Option>
                  <Option value="A01">A01 (Toán, Lý, Anh)</Option>
                  <Option value="B00">B00 (Toán, Hóa, Sinh)</Option>
                  <Option value="C00">C00 (Văn, Sử, Địa)</Option>
                  <Option value="D01">D01 (Toán, Văn, Anh)</Option>
                  <Option value="Other">Khối khác</Option>
                </Select>
              </Form.Item>

              <Form.Item
                name="avgScore"
                label="Điểm thi đại học mục tiêu (thang 30)"
                rules={[
                  { required: true, message: 'Vui lòng nhập điểm mục tiêu' },
                  { type: 'number', min: 0, max: 30, message: 'Điểm phải từ 0 đến 30' }
                  ]}
              >
                <InputNumber
                    placeholder="Ví dụ: 25.5"
                    step={0.5}
                    style={{ width: '100%' }}
                    className="rounded-md"
                 />
              </Form.Item>

              <Form.Item
                name="interests"
                label="Sở thích / Lĩnh vực quan tâm"
                tooltip="Chọn tối đa 5 sở thích giúp gợi ý ngành học tốt hơn"
              >
                <Select
                  mode="tags"
                  placeholder="Nhập hoặc chọn sở thích (ví dụ: Lập trình)"
                  tokenSeparators={[',']}
                  maxCount={5}
                  className="rounded-md"
                >
                   <Option key="lap_trinh">Lập trình</Option>
                   <Option key="doc_sach">Đọc sách</Option>
                   <Option key="the_thao">Thể thao</Option>
                   <Option key="nghe_thuat">Nghệ thuật</Option>
                   <Option key="khoa_hoc">Khoa học</Option>
                   <Option key="am_nhac">Âm nhạc</Option>
                   <Option key="du_lich">Du lịch</Option>
                   <Option key="game">Chơi game</Option>
                </Select>
              </Form.Item>

              <Form.Item className="mt-8 text-center">
                <Button
                  type="primary"
                  htmlType="submit"
                  size="large"
                  icon={<SaveOutlined />}
                  loading={loading}
                  className="px-8 rounded-lg"
                >
                  Lưu thay đổi
                </Button>
              </Form.Item>
            </Form>
        </div>
      </Card>
    </div>
  );
}