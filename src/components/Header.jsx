import { Layout, Button, Space, Tooltip, Typography } from 'antd';
import {
  CompassOutlined,
  ExperimentOutlined,
  HomeOutlined,
  RobotOutlined,
  RocketOutlined,
  TeamOutlined,
  UserOutlined,
  LogoutOutlined,
} from '@ant-design/icons';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
const { Text } = Typography;

const badgePalette = {
  student: { label: 'Học sinh', icon: <RocketOutlined />, color: 'green' },
  parent: { label: 'Phụ huynh', icon: <TeamOutlined />, color: 'blue' },
  advisor: { label: 'Cố vấn', icon: <ExperimentOutlined />, color: 'purple' },
};

const Header = () => {
  const { currentUser, logOut } = useApp();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // Navigation links logic remains the same
  const navLinks = currentUser
    ? currentUser.role === 'student'
      ? [
          { to: '/student', icon: <HomeOutlined />, label: 'Bảng tin' },
          { to: '/take-test', icon: <ExperimentOutlined />, label: 'Bài test' },
          { to: '/universities', icon: <CompassOutlined />, label: 'Trường học' },
          { to: '/roadmap', icon: <RocketOutlined />, label: 'Lộ trình' },
          { to: '/ai-coach', icon: <RobotOutlined />, label: 'AI Coach' },
        ]
      : currentUser.role === 'parent'
        ? [
            { to: '/parent', icon: <HomeOutlined />, label: 'Bảng PH' },
            { to: '/universities', icon: <CompassOutlined />, label: 'Trường học' },
            { to: '/ai-coach', icon: <RobotOutlined />, label: 'AI Coach' },
          ]
        : [ // Advisor nav
            { to: '/ai-coach', icon: <RobotOutlined />, label: 'AI Coach' },
            { to: '/universities', icon: <CompassOutlined />, label: 'Trường học' },
          ]
    : [ // Guest nav
        { to: '/', icon: <HomeOutlined />, label: 'Trang chủ' },
        { to: '/take-test', icon: <ExperimentOutlined />, label: 'Làm thử' },
        { to: '/ai-coach', icon: <RobotOutlined />, label: 'AI Coach' },
      ];

  // Primary CTA logic remains the same
  const primaryCta = currentUser
    ? currentUser.role === 'student'
      ? { label: 'Vào trang HS', action: () => navigate('/student') }
      : currentUser.role === 'parent'
        ? { label: 'Vào trang PH', action: () => navigate('/parent') }
        : { label: 'Phòng cố vấn', action: () => navigate('/ai-coach') }
    : { label: 'Bắt đầu ngay', action: () => navigate('/auth?role=student') };

  const badge = currentUser ? badgePalette[currentUser.role] : null;

  return (
    // UPDATED: Tăng chiều cao từ h-20 (80px) -> h-24 (96px)
    <Layout.Header className="sticky top-0 z-50 border-b border-gray-100 bg-white h-24 flex items-center">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-6 px-6">
        {/* Logo Button */}
        <button
          type="button"
          onClick={() => navigate('/')}
          className="flex items-center gap-3 group"
        >
          {/* UPDATED: Tăng kích thước icon logo h-10 w-10 -> h-12 w-12 */}
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-green-100 text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
            {/* UPDATED: Tăng cỡ chữ icon text-lg -> text-xl */}
            <RocketOutlined className="text-xl"/>
          </span>
          {/* UPDATED: Tăng cỡ chữ logo text-lg -> text-xl */}
          <span className="font-semibold text-xl text-gray-800 group-hover:text-green-600 transition-colors">EduPath</span>
        </button>

        {/* Navigation */}
        <nav className="hidden items-center gap-2 md:flex">
          {navLinks.map((link) => {
            const isActive = pathname === link.to;
            return (
              <Link key={link.to} to={link.to}>
                <Button
                  type="text"
                  icon={link.icon}
                   // UPDATED: Tăng chiều cao h-10 -> h-12 và cỡ chữ text-sm -> text-base
                  className={`px-5 rounded-md h-12 text-base ${
                    isActive
                      ? 'text-green-600 font-semibold bg-green-50'
                      : 'text-gray-600 hover:text-green-600 hover:bg-gray-50'
                  }`}
                 >
                  {link.label}
                </Button>
              </Link>
            );
          })}
        </nav>

        {/* User/Auth section */}
        <Space size="middle" className="items-center">
          {badge && (
            // UPDATED: Tăng padding và cỡ chữ
            <span className={`hidden items-center gap-1.5 rounded-md bg-${badge.color}-50 px-3 py-2 text-base font-medium text-${badge.color}-700 sm:flex`}>
              {badge.icon}
              {badge.label}
            </span>
          )}
          {currentUser ? (
            <Space size="middle">
              <Tooltip title="Trang cá nhân">
                <button
                  type="button"
                  onClick={() =>
                    navigate(
                      currentUser.role === 'student'
                        ? '/student'
                        : currentUser.role === 'parent'
                          ? '/parent'
                          : '/ai-coach',
                    )
                  }
                  // UPDATED: Tăng kích thước nút h-10 w-10 -> h-12 w-12
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-gray-200 bg-white hover:bg-gray-50 transition-colors"
                >
                  <UserOutlined />
                </button>
              </Tooltip>
              <Tooltip title="Đăng xuất">
                <Button
                  type="text"
                  icon={<LogoutOutlined />}
                  onClick={logOut}
                  // UPDATED: Tăng kích thước nút h-10 w-10 -> h-12 w-12
                  className="text-gray-500 hover:text-red-500 h-12 w-12"
                  aria-label="Đăng xuất" // Accessibility
                />
              </Tooltip>
            </Space>
          ) : (
            <Space size="middle">
              <Button
                type="text"
                onClick={() => navigate('/auth')}
                // UPDATED: Tăng chiều cao h-10 -> h-12 và cỡ chữ text-sm -> text-base
                className="h-12 px-6 rounded-md text-base text-gray-600 hover:text-green-600 hover:bg-gray-50"
              >
                Đăng nhập
              </Button>
              <Button
                type="primary"
                onClick={primaryCta.action}
                // UPDATED: Tăng chiều cao h-10 -> h-12 và cỡ chữ text-sm -> text-base
                className="h-12 px-6 text-base !bg-green-600 hover:!bg-green-700 rounded-lg"
              >
                {primaryCta.label}
              </Button>
            </Space>
          )}
        </Space>
      </div>
    </Layout.Header>
  );
};

export default Header;