import React from "react";
import {
  Avatar,
  Card,
  Col,
  Empty,
  Row,
  Space,
  Statistic,
  Tag,
  Typography,
  Button,
} from "antd";
import {
  AimOutlined,
  StarFilled,
  EnvironmentOutlined,
  ShareAltOutlined,
  ReadOutlined,
  BulbOutlined,
  CompassOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import "../styles/pulse.css"; // hiệu ứng sáng nút

const { Title, Text, Paragraph } = Typography;

export default function StudentDashboard() {
  const navigate = useNavigate();
  const { currentUser, profile, universities, testResult } = useApp();

  const quickTiles = [
    {
      label: "Làm bài test",
      description: "Khám phá năng lực của bạn",
      icon: <CompassOutlined style={{ fontSize: 30 }} />,
      color: "indigo",
      to: "/take-test",
    },
    {
      label: "Định hướng nghề nghiệp",
      description: "Khám phá lộ trình phù hợp",
      icon: <BulbOutlined style={{ fontSize: 30 }} />,
      color: "sky",
      to: "/roadmap",
    },
    {
      label: "Cập nhật hồ sơ",
      description: "Thêm thông tin bản thân",
      icon: <ReadOutlined style={{ fontSize: 30 }} />,
      color: "violet",
      to: "/profile",
    },
    {
      label: "Khám phá trường",
      description: "Tìm hiểu các trường đại học",
      icon: <AimOutlined style={{ fontSize: 30 }} />,
      color: "emerald",
      to: "/universities",
    },
  ];

  return (
    <div className="bg-slate-50 min-h-screen w-full overflow-x-hidden">
      {/* 🌟 Hero Banner */}
      <div
        className="relative w-full text-white overflow-hidden"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1600&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Lớp mờ overlay */}
        <div className="absolute inset-0 bg-blue-900/60 backdrop-blur-sm"></div>

        {/* Thông điệp khích lệ */}
        <div className="absolute inset-0 flex items-center justify-center text-center px-8">
          <p className="text-white/80 text-xl md:text-2xl font-semibold italic drop-shadow-lg">
            “Học hôm nay — dẫn lối tương lai ngày mai ✨”
          </p>
        </div>

        <div className="relative z-10 px-12 py-20 flex flex-col lg:flex-row items-center justify-between gap-10">
          {/* Bên trái */}
          <div className="flex items-center gap-6">
            <Avatar
              size={100}
              src={
                currentUser?.avatar ||
                "https://api.dicebear.com/7.x/thumbs/svg?seed=Student"
              }
              className="ring-4 ring-white shadow-xl"
            />
            <div>
              <Title
                level={2}
                className="!text-4xl !font-extrabold !text-white drop-shadow-lg"
              >
                Xin chào, {currentUser?.fullName || "Học Sinh Test"}
              </Title>
              <Text className="text-white/85 text-base mt-1 block">
                Cập nhật tiến độ học tập và khám phá định hướng nghề nghiệp của
                bạn
              </Text>

              <div className="mt-6 flex gap-4">
                <Button
                  type="primary"
                  size="large"
                  className="bg-green-500 hover:bg-green-600 border-0 text-white animate-pulse-smooth"
                  onClick={() => navigate("/assessment")}
                >
                  Làm test ngay
                </Button>
                <Button
                  size="large"
                  className="bg-white/90 hover:bg-white text-gray-800 border-0 shadow"
                  onClick={() => navigate("/profile")}
                >
                  Xem hồ sơ
                </Button>
              </div>
            </div>
          </div>

          {/* Bên phải */}
          <div className="bg-white/10 backdrop-blur-md px-8 py-5 rounded-2xl shadow-lg border border-white/20 text-center">
            <Space size="large">
              <Statistic
                title={<span className="text-white/80 text-base">Bài test</span>}
                value={testResult ? 1 : 0}
                suffix="đã làm"
                valueStyle={{ color: "#fff", fontWeight: "bold" }}
              />
              <Statistic
                title={<span className="text-white/80 text-base">Trường lưu</span>}
                value={profile?.savedUniversities?.length || 0}
                suffix="trường"
                valueStyle={{ color: "#fff", fontWeight: "bold" }}
              />
              <Statistic
                title={<span className="text-white/80 text-base">Lộ trình</span>}
                value={profile?.roadmapUnlocked ? "Đã mở" : "Chưa mở"}
                valueStyle={{ color: "#fff", fontWeight: "bold" }}
              />
            </Space>
          </div>
        </div>
      </div>

      {/* ⚡ Thao tác nhanh */}
      <div className="px-10 py-8 w-full">
        <Title level={4} className="!text-gray-800 !mb-5">
        Thao tác nhanh
        </Title>
        <Row gutter={[24, 24]} className="w-full">
          {quickTiles.map((tile) => (
            <Col key={tile.label} xs={24} sm={12} md={6}>
              <Card
                hoverable
                onClick={() => navigate(tile.to)}
                className={`group border-0 rounded-2xl bg-white/90 backdrop-blur-lg shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer w-full`}
                bodyStyle={{ padding: "2rem" }}
              >
                <div className="flex flex-col items-center text-center">
                  <div
                    className={`h-16 w-16 mb-4 rounded-2xl flex items-center justify-center bg-${tile.color}-100 text-${tile.color}-600 group-hover:scale-110 transition-transform duration-300`}
                  >
                    {tile.icon}
                  </div>
                  <Title
                    level={4}
                    className="!text-base !font-semibold !mb-1 text-gray-700"
                  >
                    {tile.label}
                  </Title>
                  <Text className="text-gray-500">{tile.description}</Text>
                </div>
              </Card>
            </Col>
          ))}
        </Row>
      </div>

      {/* 🎯 Mục tiêu học tập + Test mới nhất */}
      <div className="px-10 pb-8 w-full">
        <Row gutter={[24, 24]} align="stretch">
          <Col xs={24} md={12}>
            <Card
              className="border-0 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 bg-white/95 w-full h-full"
              title={
                <span className="font-semibold">
                  <StarFilled className="text-yellow-500" /> Mục tiêu học tập
                </span>
              }
            >
              <Space direction="vertical" size="large">
                <div className="flex items-center gap-3">
                  <Tag color="gold">Điểm nóng</Tag>
                  <Text>Giữ GPA trên 8.0 mỗi học kỳ</Text>
                </div>
                <div>
                  <Text className="text-sm text-gray-500 mb-2 block">
                    Sở thích hiện tại:
                  </Text>
                  <Space wrap>
                    {(profile?.interests?.length
                      ? profile.interests
                      : ["Cập nhật sở thích"]
                    ).map((chip) => (
                      <Tag key={chip} color="blue">
                        {chip}
                      </Tag>
                    ))}
                  </Space>
                </div>
              </Space>
            </Card>
          </Col>

          <Col xs={24} md={12}>
            <Card
              title={
                <span className="font-semibold">
                  <BulbOutlined className="text-indigo-500" /> Test mới nhất
                </span>
              }
              className="border-0 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 bg-white/95 w-full h-full"
            >
              {testResult ? (
                <>
                  <Text className="block mb-2 text-gray-600">
                    Kết quả: <strong>{testResult.score}</strong> điểm
                  </Text>
                  <Button
                    type="primary"
                    className="pulse-button bg-indigo-500 hover:bg-indigo-600 border-0"
                    onClick={() => navigate("/assessment")}
                  >
                    Xem chi tiết
                  </Button>
                </>
              ) : (
                <>
                  <Empty description="Chưa có bài test nào" />
                  <div className="text-center mt-3">
                    <Button
                      type="primary"
                      className="pulse-button bg-indigo-500 hover:bg-indigo-600 border-0"
                      onClick={() => navigate("/assessment")}
                    >
                      Làm test ngay
                    </Button>
                  </div>
                </>
              )}
            </Card>
          </Col>
        </Row>
      </div>

      {/* 🏫 Trường đã lưu */}
      <div className="px-10 pb-8 w-full">
        <Card
          title={
            <span className="font-semibold">
              <EnvironmentOutlined className="text-green-500" /> Trường đã lưu
            </span>
          }
          className="border-0 shadow-xl rounded-2xl bg-white/95 w-full"
        >
          {profile?.savedUniversities?.length ? (
            <Row gutter={[24, 24]}>
              {universities
                .filter((u) => profile.savedUniversities.includes(u.id))
                .map((uni) => (
                  <Col xs={24} md={12} key={uni.id}>
                    <Card
                      hoverable
                      className="rounded-2xl border-0 shadow-md hover:shadow-xl transition-transform hover:-translate-y-1 w-full"
                    >
                      <Title level={5} className="!text-gray-700">
                        {uni.name}
                      </Title>
                      <Space>
                        <Tag color="blue">{uni.city}</Tag>
                        <Tag color="green">{uni.tuitionPerYear} triệu/năm</Tag>
                      </Space>
                    </Card>
                  </Col>
                ))}
            </Row>
          ) : (
            <Empty description="Chưa có trường yêu thích" />
          )}
        </Card>
      </div>

      {/* 👨‍👩‍👧 Liên kết phụ huynh */}
      <div className="px-10 pb-16 w-full">
        <Card className="rounded-3xl border-0 shadow-xl bg-gradient-to-r from-pink-50 via-rose-50 to-purple-50 text-center py-10 w-full">
          <div className="inline-flex flex-col items-center w-full">
            <div className="h-20 w-20 flex items-center justify-center rounded-full bg-pink-100 mb-4 shadow-md">
              <ShareAltOutlined className="text-3xl text-pink-500" />
            </div>
            <Title level={3} className="!text-gray-800 mb-2">
              Chia sẻ với phụ huynh
            </Title>
            <Paragraph className="!text-gray-500 mb-4">
              Gửi mã dưới đây để phụ huynh liên kết tài khoản của bạn
            </Paragraph>
            <div className="px-8 py-3 border-2 border-dashed border-pink-200 bg-white rounded-xl text-lg font-bold text-pink-600 shadow-sm">
              {currentUser?.linkedParentCode || "Đang tạo..."}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
