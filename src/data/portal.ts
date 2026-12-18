export type AppIconKey =
  | 'trending'
  | 'compass'
  | 'book'
  | 'chart'
  | 'send'
  | 'lock'
  | 'folder'
  | 'wallet'
  | 'terminal'
  | 'globe'
  | 'sparkles'
  | 'activity'

export type AppStatus = 'live' | 'beta' | 'building'

export interface DeepLink {
  label: string
  url: string
}

export interface PortalApp {
  id: string
  shortcut: string
  name: string
  englishName: string
  pillar: string
  tagline: string
  description: string
  url: string
  icon: AppIconKey
  status: AppStatus
  version: string
  accent: {
    text: string
    bg: string
    border: string
    dot: string
  }
  featured?: boolean
  isPrivate?: boolean
  deepLinks: DeepLink[]
}

export interface ProfileConfig {
  name: string
  handle: string
  domain: string
  role: string
  location: string
  bio: string
  email: string
  socials: {
    label: string
    url: string
  }[]
}

/**
 * Chỉnh sửa thông tin cá nhân của bạn tại đây.
 * Toàn bộ 3 giao diện (Editorial, Bento, Command) sẽ tự động cập nhật.
 */
export const PROFILE: ProfileConfig = {
  name: 'Đạt Vũ',
  handle: 'datvu',
  domain: 'datvu.io.vn',
  role: 'Builder · Investor · Lifelong Learner',
  location: 'Việt Nam',
  bio: 'Xin chào, mình là Đạt. Đây là bàn làm việc số cá nhân — nơi tập hợp những công cụ nhỏ mình tự xây dựng để phục vụ đầu tư, lưu giữ tri thức từ sách và phân tích dữ liệu.',
  email: 'hello@datvu.io.vn',
  socials: [
    { label: 'GitHub', url: 'https://github.com' },
    { label: 'LinkedIn', url: 'https://linkedin.com' },
    { label: 'Email', url: 'mailto:hello@datvu.io.vn' },
  ],
}

/**
 * Danh sách các ứng dụng hiển thị trên portal.
 * Khi bạn có thêm app mới, chỉ cần thêm 1 object vào mảng này.
 */
export const PORTAL_APPS: PortalApp[] = [
  {
    id: 'stock-valuation',
    shortcut: '1',
    name: 'Định giá cổ phiếu',
    englishName: 'Stock Valuation',
    pillar: 'Tài chính',
    tagline: 'Phân tích giá trị nội tại & theo dõi doanh nghiệp',
    description:
      'Bộ công cụ định giá theo DCF, P/E, P/B, đọc nhanh chỉ số tài chính và quản lý danh mục theo dõi dài hạn.',
    url: 'https://dinhgiacophieu.datvu.io.vn/',
    icon: 'trending',
    status: 'live',
    version: 'v1.4',
    featured: true,
    accent: {
      text: 'text-emerald-700',
      bg: 'bg-emerald-50',
      border: 'border-emerald-200/80',
      dot: 'bg-emerald-500',
    },
    deepLinks: [],
  },
  // Các ứng dụng riêng tư được quản lý qua biến môi trường PRIVATE_APPS_JSON trên server.
  {
    id: 'book-summary',
    shortcut: '2',
    name: 'Book Summary',
    englishName: 'Reading & Notes',
    pillar: 'Tri thức',
    tagline: 'Tóm tắt sách, ghi chú & ý tưởng đọng lại',
    description:
      'Thư viện số lưu trữ tóm tắt sách đã đọc, trích dẫn tâm đắc và hệ thống hóa các mô hình tư duy quan trọng.',
    url: 'http://books-summary.datvu.io.vn/',
    icon: 'book',
    status: 'live',
    version: 'v1.2',
    accent: {
      text: 'text-indigo-700',
      bg: 'bg-indigo-50',
      border: 'border-indigo-200/80',
      dot: 'bg-indigo-500',
    },
    deepLinks: [],
  },
  {
    id: 'statistic',
    shortcut: '3',
    name: 'Statistic',
    englishName: 'Data & Analytics',
    pillar: 'Dữ liệu',
    tagline: 'Thống kê, trực quan hóa & thực nghiệm dữ liệu',
    description:
      'Công cụ tính toán xác suất, phân tích thống kê, kiểm định giả thuyết và trực quan hóa các tập dữ liệu quan tâm.',
    url: 'http://statistics.datvu.io.vn/',
    icon: 'chart',
    status: 'beta',
    version: 'v0.9',
    accent: {
      text: 'text-sky-700',
      bg: 'bg-sky-50',
      border: 'border-sky-200/80',
      dot: 'bg-sky-500',
    },
    deepLinks: [],
  },
  {
    id: 'infogate',
    shortcut: '4',
    name: 'Info-Gate',
    englishName: 'Telegram Bot & Reading Hub',
    pillar: 'Thông tin',
    tagline: 'Chat với bot Telegram để gom bài đọc & ghi chú cá nhân',
    description:
      'Chat và gửi link bài báo, video YouTube hay ghi chú vào bot Telegram để tự động lưu trữ, bóc tách nội dung, tìm kiếm toàn văn và đọc sâu cuối ngày.',
    url: 'https://infogate.datvu.io.vn/',
    icon: 'send',
    status: 'live',
    version: 'v1.0',
    accent: {
      text: 'text-amber-700',
      bg: 'bg-amber-50',
      border: 'border-amber-200/80',
      dot: 'bg-amber-500',
    },
    deepLinks: [],
  },
]
