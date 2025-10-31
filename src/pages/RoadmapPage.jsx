import { Button, Card, Empty, Result, Space, Timeline, Tag } from 'antd';
import { useMemo, useState } from 'react';
// *** LƯU Ý: Nếu bạn đã tách file context, hãy đổi đường dẫn import này ***
// import { useApp } from '../context/useApp.jsx'; // Đường dẫn mới nếu đã tách file
import { useApp } from '../context/AppContext.jsx'; // Đường dẫn hiện tại trong code bạn gửi
import React from 'react'; // Nên thêm import React nếu chưa có

const statusTone = {
  todo: 'blue',
  doing: 'orange',
  done: 'green',
};

const statusLabel = {
  todo: 'Chưa bắt đầu',
  doing: 'Đang làm',
  done: 'Hoàn thành',
};

const RoadmapPage = () => {
  const { currentUser, findProfile, toggleRoadmapStep, unlockRoadmap } = useApp();
  const profile = currentUser ? findProfile(currentUser.id) : null;
  const [banner, setBanner] = useState({ tone: 'neutral', text: '' });

  const grouped = useMemo(() => {
    if (!profile?.roadmap?.length) return [];
    const map = new Map();
    profile.roadmap.forEach((step) => {
      if (!map.has(step.phase)) map.set(step.phase, []);
      map.get(step.phase).push(step);
    });
    return Array.from(map.entries());
  }, [profile]);

  if (!currentUser || currentUser.role !== 'student') {
    return (
      <Card bordered={false} className="shadow-lg">
        <Result status="403" title="Chỉ dành cho học sinh" subTitle="Đăng nhập bằng tài khoản học sinh để chỉnh lộ trình." />
      </Card>
    );
  }

  const handleUnlock = () => {
    const res = unlockRoadmap();
    if (!res?.ok) {
      setBanner({ tone: 'error', text: res?.message || 'Không mở được lộ trình.' });
      return;
    }
    setBanner({ tone: 'success', text: 'Đã mở khóa lộ trình, kéo xuống để xem.' });
  };

  if (!profile?.roadmapUnlocked) {
    return (
      <Card bordered={false} className="shadow-xl" bodyStyle={{ padding: '3rem' }}>
        <Result
          icon={null}
          title="Mở khóa lộ trình"
          subTitle="Bản đồ 10 bước từ THPT tới đại học"
          extra={
            <Space direction="vertical" size="large" className="items-center">
              <Button type="primary" shape="round" size="large" onClick={handleUnlock}>
                Thanh toán giữ lớp 199.000đ
              </Button>
              <Space size="small">
                <Tag color="blue">Tự động sắp lịch</Tag>
                <Tag color="green">Đồng bộ phụ huynh</Tag>
                <Tag color="purple">Theo dõi trạng thái</Tag>
              </Space>
              {banner.text && (
                <div
                  className={`rounded-full px-4 py-2 text-sm ${banner.tone === 'error' ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}
                >
                  {banner.text}
                </div>
              )}
            </Space>
          }
        />
      </Card>
    );
  }

  return (
    <div className="p-4 md:p-8 lg:p-12 bg-slate-50 min-h-screen"> {/* Thêm padding và background */}
      <Space direction="vertical" size="large" className="w-full">
        {banner.text && (
          <div
            className={`rounded-lg px-4 py-2 text-sm text-center mb-4 ${banner.tone === 'error' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}
          >
            {banner.text}
          </div>
        )}
        {grouped.length ? (
          grouped.map(([phase, steps]) => (
            <Card key={phase} title={<span className="font-semibold text-lg">{phase}</span>} bordered={false} className="shadow-lg rounded-2xl overflow-hidden">
              <Timeline
              className="px-4 py-2" // Thêm padding cho Timeline
                items={steps.map((step) => ({
                  color: statusTone[step.status] || 'blue',
                  label: <span className="text-gray-500 text-xs">{step.dueDate}</span>, // Style cho label
                  children: (
                    <Button
                      type="text"
                      onClick={() => toggleRoadmapStep(currentUser.id, step.id)}
                      // Style lại button cho đẹp hơn
                      className="flex w-full items-center justify-between rounded-lg border border-gray-200 bg-white px-4 py-3 hover:bg-gray-50 transition-colors duration-200 text-left mb-2 shadow-sm"
                      style={{ height: 'auto', lineHeight: 'normal', whiteSpace: 'normal' }} // Cho phép text xuống dòng
                    >
                      <span className="flex-1 text-sm font-medium text-slate-700 mr-4">{step.title}</span>
                      <Tag color={statusTone[step.status] || 'blue'} className="flex-shrink-0">{statusLabel[step.status]}</Tag>
                    </Button>
                  ),
                }))}
              />
            </Card>
          ))
        ) : (
          <Card bordered={false} className="shadow-lg rounded-2xl">
            <Empty description="Làm test và mở khóa để nhận lộ trình cá nhân" />
          </Card>
        )}
      </Space>
    </div>
  );
};

export default RoadmapPage;