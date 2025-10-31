import { Avatar, Button, Card, Col, Row, Space, Tag, Typography } from 'antd';
import {
  AimOutlined,
  BulbOutlined,
  CompassOutlined,
  ExperimentOutlined,
  // SmileOutlined, // Replaced with Avatar image
  TeamOutlined,
  CheckCircleOutlined,
  ArrowRightOutlined,
  HomeOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { assessmentCatalog } from '../data/assessments.js'; // Ensure this path is correct

const { Title, Paragraph, Text } = Typography;

// Feature Tiles
const featureTiles = [
  {
    icon: <ExperimentOutlined className="text-4xl text-green-600" />,
    title: 'Test cực nhanh',
    description: 'RIASEC - MBTI - MAPP - MI',
  },
  {
    icon: <AimOutlined className="text-4xl text-green-600" />,
    title: 'Gợi ý thông minh',
    description: 'Top 3 nhóm ngành phù hợp',
  },
  {
    icon: <CompassOutlined className="text-4xl text-green-600" />,
    title: 'Bản đồ trường',
    description: 'Lọc theo điểm & thành phố',
  },
  {
    icon: <TeamOutlined className="text-4xl text-green-600" />,
    title: 'Đồng bộ gia đình',
    description: 'Phụ huynh xem ngay',
  },
];

// Test Icons & Cards
const testIcons = {
  riasec: <CompassOutlined />,
  mbti: <BulbOutlined />,
  mapp: <AimOutlined />,
  gardner: <ExperimentOutlined />,
};
const testCards = assessmentCatalog.map((test) => ({
  id: test.id,
  label: test.name,
  vibe: test.tagline,
  icon: testIcons[test.id] ?? <CompassOutlined />,
  badge: test.shortLabel,
}));

const heroBackgroundImage = assessmentCatalog[1]?.coverImage || 'default_background_image.jpg';
const sampleAvatarUrl = "https://api.dicebear.com/9.x/pixel-art/svg?seed=MinhAnh&backgroundColor=b6e3f4";

// Component SVG cho dải phân cách lượn sóng
const WaveSvg = ({ fillColor }) => (
  <div className="absolute top-0 left-0 w-full h-24" style={{ transform: 'translateY(-100%)', zIndex: 10 }}>
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" preserveAspectRatio="none" className="w-full h-full">
      <path
        fill={fillColor} // Màu nền của section mà nó "dẫn vào"
        fillOpacity="1"
        // Đây là đường path SVG tạo sóng
        d="M0,192L48,197.3C96,203,192,213,288,208C384,203,480,181,576,176C672,171,768,181,864,197.3C960,213,1056,235,1152,229.3C1248,224,1344,192,1392,176L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
      ></path>
    </svg>
  </div>
);


const LandingPage = () => {
  const navigate = useNavigate();

  return (
    // Giữ space-y-24, nó sẽ tạo khoảng trống cho dải phân cách
    <div className="space-y-24 pb-24">

      {/* Hero Section (Không đổi) */}
      <section
        className="relative h-[550px] flex items-center justify-center text-center text-white"
      >
        <img
          src={heroBackgroundImage}
          alt="Học sinh chọn trường"
          className="absolute inset-0 w-full h-full object-cover z-0"
        />
        <div className="absolute inset-0 bg-black/60 z-10" />
        <div className="relative z-20 p-8 mx-auto w-full max-w-5xl px-4">
          <Space direction="vertical" size="large" className="w-full">
            <Tag color="green" className="w-fit rounded-full px-5 py-1.5 text-xs font-medium tracking-wide">
              Hướng nghiệp cho thế hệ Alpha & Gen Z
            </Tag>
            <Title level={1} className="!text-5xl md:!text-6xl !font-bold !text-white !leading-tight">
              Chọn đường sớm,<br />
              học không mệt
            </Title>
            <Paragraph className="!text-lg md:!text-xl !text-white/90 !leading-relaxed max-w-2xl mx-auto">
              EduPath giúp học sinh Việt khám phá bản thân, nhận lộ trình cá nhân hóa và kết nối phụ huynh trong một trải nghiệm sống động.
            </Paragraph>
            <Space size="middle" wrap className="justify-center pt-4">
              <Button
                size="large"
                icon={<ArrowRightOutlined />}
                onClick={() => navigate('/auth?role=student')}
                className="h-12 px-8 text-base font-semibold bg-green-600 text-white border-none hover:!bg-green-700 rounded-lg"
              >
                Bắt đầu (Học sinh)
              </Button>
              <Button
                size="large"
                onClick={() => navigate('/auth?role=parent')}
                className="h-12 px-8 text-base font-semibold bg-white text-gray-800 border border-gray-300 hover:!bg-gray-100 rounded-lg"
              >
                Chế độ phụ huynh
              </Button>
            </Space>
          </Space>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-20 bg-emerald-50">
        <WaveSvg fillColor="#f0fdfa" /> {/* Màu emerald-50 */}
        <div className="mx-auto w-full px-4">
          <div className="text-center mb-12">
            <Title level={2} className="!text-3xl md:!text-4xl !font-bold !text-gray-900 !mb-3">
              Tại sao chọn EduPath?
            </Title>
            <Paragraph className="!text-lg !text-gray-600 max-w-3xl mx-auto">
              Công cụ toàn diện giúp học sinh khám phá tiềm năng và lập kế hoạch tương lai
            </Paragraph>
          </div>
          <Row gutter={[32, 32]}>
            {featureTiles.map((item) => (
              <Col xs={24} sm={12} lg={6} key={item.title}>
                <Card
                  bordered={false}
                  className="h-full text-center bg-white rounded-xl border border-gray-100 hover:border-gray-200 transition-colors duration-300 shadow-sm hover:shadow-md"
                  bodyStyle={{ padding: '2.5rem 2rem' }}
                >
                  <div className="mb-5">
                    {item.icon}
                  </div>
                  <Title level={4} className="!text-lg !font-semibold !text-gray-900 !mb-2">
                    {item.title}
                  </Title>
                  <Paragraph className="!text-sm !text-gray-600 !mb-0">
                    {item.description}
                  </Paragraph>
                </Card>
              </Col>
            ))}
          </Row>
        </div>
      </section>

      {/* Test Selection Section */}
      <section className="relative py-20 bg-gray-50">
        <WaveSvg fillColor="#f9fafb" /> {/* Màu gray-50 */}
        <div className="mx-auto w-full px-4">
          
          {/* *** PHẦN ĐÃ THAY ĐỔI *** */}
          {/* Đổi từ flex-row và justify-between sang flex-col, items-center, và text-center */}
          <div className="flex flex-col items-center text-center gap-4 mb-12">
            <div>
              <Title level={2} className="!text-3xl md:!text-4xl !font-bold !text-gray-900 !mb-2">
                Chọn bộ test phù hợp
              </Title>
              <Paragraph className="!text-lg !text-gray-600 !mb-0">
                Khám phá bản thân với các bài test chuyên nghiệp
              </Paragraph>
            </div>
            <Button
              size="large"
              icon={<ArrowRightOutlined />}
              onClick={() => navigate('/take-test')}
              className="h-12 px-6 bg-green-600 text-white border-none hover:!bg-green-700 rounded-lg"
            >
              Làm test ngay
            </Button>
          </div>
          {/* *** KẾT THÚC PHẦN THAY ĐỔI *** */}

          <Row gutter={[24, 24]}>
            {testCards.map((card) => (
              <Col xs={24} sm={12} lg={6} key={card.id}>
                <Card
                  hoverable
                  className="h-full group cursor-pointer bg-white border border-transparent hover:border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 rounded-xl"
                  onClick={() => navigate('/take-test', { state: { preset: card.id } })}
                  bodyStyle={{ padding: '1.5rem' }}
                >
                  <Space direction="vertical" size="middle" className="w-full">
                    <div className="flex items-center justify-between">
                      <Space size="small">
                        <Tag color="green" className="rounded-full text-xs px-2">Miễn phí</Tag>
                        <Tag color="teal" className="rounded-full text-xs px-2">{card.badge}</Tag>
                      </Space>
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <ArrowRightOutlined className="text-green-600" />
                      </div>
                    </div>
                    <div className="text-green-600 text-3xl pt-2 pb-1">
                      {card.icon}
                    </div>
                    <div>
                      <Title level={4} className="!text-lg !font-semibold !text-gray-900 !mb-1">
                        {card.label}
                      </Title>
                      <Paragraph className="!text-sm !text-gray-600 !mb-0">
                        {card.vibe}
                      </Paragraph>
                    </div>
                  </Space>
                </Card>
              </Col>
            ))}
          </Row>
        </div>
      </section>

      {/* Sample Profile Section */}
      <section className="relative py-20 bg-emerald-50">
        <WaveSvg fillColor="#f0fdfa" /> {/* Màu emerald-50 */}
        <div className="mx-auto w-full px-4">
          <Row gutter={[48, 48]} align="stretch">
            <Col xs={24} md={12} className="flex">
              <Card bordered={false} className="bg-white rounded-xl shadow-lg w-full p-6">
                <Space direction="vertical" size="large" className="w-full">
                  <Tag color="green" className="w-fit rounded-full px-5 py-1.5 text-xs font-medium tracking-wide">
                    Hồ sơ mẫu
                  </Tag>
                  <div className="flex items-center gap-6 mt-2">
                    <Avatar
                      size={80}
                      src={sampleAvatarUrl}
                      alt="Ảnh đại diện Minh Anh"
                      className="border-2 border-white shadow-md"
                    />
                    <div>
                      <Title level={3} className="!text-2xl !font-bold !text-gray-900 !mb-1">
                        Minh Anh - Lớp 11A1
                      </Title>
                      <Text className="text-lg text-gray-600">GPA 8.4 - Tổ hợp A00</Text>
                    </div>
                  </div>
                  <Space size="middle" wrap className="mt-2">
                    <Tag className="px-4 py-2 text-sm border border-gray-200 bg-gray-50 rounded">Yêu thích: Khoa học dữ liệu</Tag>
                    <Tag className="px-4 py-2 text-sm border border-gray-200 bg-gray-50 rounded">Đã lưu 3 trường</Tag>
                    <Tag className="px-4 py-2 text-sm border border-gray-200 bg-gray-50 rounded">CLB STEM & MC</Tag>
                  </Space>
                  <Button
                    size="large"
                    icon={<ArrowRightOutlined />}
                    onClick={() => navigate('/student')}
                    className="h-14 px-10 text-base bg-green-600 text-white border-none rounded-lg hover:!bg-green-700 mt-4"
                  >
                    Xem dashboard mẫu
                  </Button>
                </Space>
              </Card>
            </Col>
            <Col xs={24} md={12} className="flex">
              <Card bordered={false} className="bg-white rounded-xl shadow-lg w-full p-6">
                <Space direction="vertical" size="middle" className="w-full">
                  <div className="flex items-center gap-3">
                    <CheckCircleOutlined className="text-xl text-green-500" />
                    <Paragraph className="text-sm uppercase tracking-wider text-gray-500 font-medium !mb-0">
                      Lộ trình cá nhân (ví dụ)
                    </Paragraph>
                  </div>
                  <Title level={3} className="!text-2xl !font-bold !text-gray-900 !mb-3">
                    3 điểm chạm quan trọng
                  </Title>
                  <Space direction="vertical" size="small" className="w-full">
                    {[
                      'Ôn chắc Toán Lý Hóa',
                      'Làm dự án STEM ghi portfolio',
                      'Khóa danh sách 5 trường mơ ước'
                    ].map((item, index) => (
                      <div key={index} className="flex items-center gap-3 p-4 rounded-lg border border-gray-100 hover:bg-gray-50 transition-colors">
                        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-green-100 text-green-700 text-sm font-bold flex-shrink-0">
                          {index + 1}
                        </div>
                        <Text className="text-base text-gray-700">{item}</Text>
                      </div>
                    ))}
                  </Space>
                </Space>
              </Card>
            </Col>
          </Row>
        </div>
      </section>

    </div>
  );
};

export default LandingPage;