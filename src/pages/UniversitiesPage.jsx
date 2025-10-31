import React, { useMemo, useState, useEffect, useRef } from 'react';
import { Card, Select, Slider, Space, Tag, Typography } from 'antd';
import { EnvironmentOutlined } from '@ant-design/icons';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const { Title, Text, Paragraph } = Typography;
const { Option } = Select;

// Fix lỗi icon Leaflet
import iconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png';
import iconUrl from 'leaflet/dist/images/marker-icon.png';
import shadowUrl from 'leaflet/dist/images/marker-shadow.png';
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({ iconRetinaUrl, iconUrl, shadowUrl });

// Mock data
const mockUniversities = [
  { id: 'BK_HANOI', name: 'Đại học Bách khoa Hà Nội', address: 'Số 1 Đại Cồ Việt, Hai Bà Trưng, Hà Nội', city: 'Hà Nội', minScore: 27.5, latitude: 21.0058, longitude: 105.8431 },
  { id: 'KTQD_HANOI', name: 'Đại học Kinh tế Quốc dân', address: '207 Giải Phóng, Đồng Tâm, Hai Bà Trưng, Hà Nội', city: 'Hà Nội', minScore: 28.0, latitude: 21.0036, longitude: 105.8415 },
  { id: 'QGHN_HANOI', name: 'Đại học Quốc gia Hà Nội', address: '144 Xuân Thủy, Cầu Giấy, Hà Nội', city: 'Hà Nội', minScore: 26.5, latitude: 21.0375, longitude: 105.7836 },
  { id: 'BK_HCM', name: 'Đại học Bách khoa TP.HCM', address: '268 Lý Thường Kiệt, Q10, TP. HCM', city: 'TP. Hồ Chí Minh', minScore: 27.0, latitude: 10.7720, longitude: 106.6579 },
  { id: 'KHTN_HCM', name: 'Đại học Khoa học Tự nhiên TP.HCM', address: '227 Nguyễn Văn Cừ, Q5, TP. HCM', city: 'TP. Hồ Chí Minh', minScore: 26.0, latitude: 10.7628, longitude: 106.6822 },
  { id: 'BK_DANANG', name: 'Đại học Bách khoa Đà Nẵng', address: '54 Nguyễn Lương Bằng, Liên Chiểu, Đà Nẵng', city: 'Đà Nẵng', minScore: 25.5, latitude: 16.0743, longitude: 108.1499 },
];

const allCities = [...new Set(mockUniversities.map((u) => u.city))];

export default function UniversitiesPage() {
  const [filters, setFilters] = useState({ city: 'all', score: 25 });
  const [selectedUniversity, setSelectedUniversity] = useState(null);
  const mapRef = useRef(null);
  const markersRef = useRef([]);

  // Khởi tạo map chỉ 1 lần
  useEffect(() => {
    if (!mapRef.current) {
      mapRef.current = L.map('map', {
        center: [16.0471, 108.202],
        zoom: 6,
        zoomControl: true,
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
      }).addTo(mapRef.current);
    }
  }, []);

  // Cập nhật marker khi filter thay đổi
  useEffect(() => {
    if (!mapRef.current) return;
    const map = mapRef.current;

    // Xóa markers cũ
    markersRef.current.forEach((m) => map.removeLayer(m));
    markersRef.current = [];

    const filtered = mockUniversities.filter((uni) => {
      const cityMatch = filters.city === 'all' || uni.city === filters.city;
      const scoreMatch = uni.minScore >= filters.score;
      return cityMatch && scoreMatch;
    });

    // Thêm markers mới
    filtered.forEach((uni) => {
      const marker = L.marker([uni.latitude, uni.longitude])
        .addTo(map)
        .bindPopup(
          `<b>${uni.name}</b><br>${uni.address}<br><span style="color:green;">Điểm tối thiểu: ${uni.minScore}</span>`
        );
      markersRef.current.push(marker);
    });

    // Auto zoom về vùng có dữ liệu
    if (filtered.length > 0) {
      const group = L.featureGroup(markersRef.current);
      map.fitBounds(group.getBounds(), { padding: [30, 30] });
    }
  }, [filters]);

  // Khi chọn 1 trường
  useEffect(() => {
    if (!mapRef.current || !selectedUniversity) return;
    const map = mapRef.current;
    map.flyTo([selectedUniversity.latitude, selectedUniversity.longitude], 14, { duration: 1.2 });
    L.popup()
      .setLatLng([selectedUniversity.latitude, selectedUniversity.longitude])
      .setContent(`<b>${selectedUniversity.name}</b><br>${selectedUniversity.address}`)
      .openOn(map);
  }, [selectedUniversity]);

  const handleFilterChange = (key, value) => setFilters((prev) => ({ ...prev, [key]: value }));

  const filteredUniversities = useMemo(
    () =>
      mockUniversities.filter((uni) => {
        const cityMatch = filters.city === 'all' || uni.city === filters.city;
        const scoreMatch = uni.minScore >= filters.score;
        return cityMatch && scoreMatch;
      }),
    [filters]
  );

  return (
    <div className="flex flex-row h-[calc(100vh-80px)] bg-slate-50">
      {/* Cột trái */}
      <div className="w-full md:w-1/3 p-5 bg-white overflow-y-auto shadow-lg z-10 border-r border-slate-100">
        <Title level={3}>Bản đồ trường</Title>
        <Paragraph type="secondary">Lọc các trường theo khu vực và điểm chuẩn</Paragraph>

        <Space direction="vertical" size="large" className="w-full">
          <Space direction="vertical" className="w-full">
            <Text strong>Chọn thành phố</Text>
            <Select
              size="large"
              value={filters.city}
              onChange={(v) => handleFilterChange('city', v)}
              className="w-full"
            >
              <Option value="all">Tất cả</Option>
              {allCities.map((city) => (
                <Option key={city}>{city}</Option>
              ))}
            </Select>
          </Space>

          <Space direction="vertical" className="w-full">
            <Text strong>Điểm chuẩn tối thiểu: {filters.score}</Text>
            <Slider
              min={24}
              max={30}
              step={0.5}
              value={filters.score}
              onChange={(v) => handleFilterChange('score', v)}
            />
          </Space>
        </Space>

        <hr className="my-5" />

        <Space direction="vertical" size="middle" className="w-full">
          <Title level={4}>Kết quả ({filteredUniversities.length})</Title>
          {filteredUniversities.map((uni) => (
            <Card
              key={uni.id}
              hoverable
              onClick={() => setSelectedUniversity(uni)}
              className={`transition-all duration-300 ${
                selectedUniversity?.id === uni.id
                  ? 'border-2 border-green-600 shadow-lg'
                  : 'border border-slate-200 hover:shadow-md'
              }`}
            >
              <Title level={5}>{uni.name}</Title>
              <Text type="secondary">
                <EnvironmentOutlined /> {uni.address}
              </Text>
              <div className="mt-2">
                <Tag color="green">Điểm tối thiểu: {uni.minScore}</Tag>
              </div>
            </Card>
          ))}
        </Space>
      </div>

      {/* Cột phải: Map */}
      <div className="w-full md:w-2/3 h-full">
        <div id="map" className="w-full h-full rounded-xl overflow-hidden shadow-md" />
      </div>
    </div>
  );
}
