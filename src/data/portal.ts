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
  | 'workflow'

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
  bio: 'Xin chào, mình là Đạt. Đây là bàn làm việc số cá nhân — nơi tập hợp các công cụ mình tự xây dựng để phục vụ đầu tư chứng khoán, ghi chép sách, tổng hợp dữ liệu thống kê và lưu trữ thông tin hàng ngày.',
  email: 'hello@datvu.io.vn',
  socials: [
    { label: 'GitHub', url: 'https://github.com' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/vu-thanh-dat-6aa81261/' },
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
    tagline: 'Phân tích, định giá cổ phiếu & theo dõi thị trường',
    description:
      'Nền tảng phân tích cơ bản, kỹ thuật và định giá cổ phiếu đa mô hình có trợ lý AI, hỗ trợ so sánh doanh nghiệp, backtest, bản tin thị trường và quản lý watchlist.',
    url: 'https://dinhgiacophieu.datvu.io.vn/',
    icon: 'trending',
    status: 'live',
    version: 'v1.4',
    featured: true,
    accent: {
      text: 'text-emerald-700 dark:text-emerald-400',
      bg: 'bg-emerald-50 dark:bg-emerald-950/60',
      border: 'border-emerald-200/80 dark:border-emerald-800/60',
      dot: 'bg-emerald-500',
    },
    deepLinks: [],
  },
  // Các ứng dụng riêng tư được quản lý qua biến môi trường PRIVATE_APPS_JSON trên server.
  {
    id: 'book-summary',
    shortcut: '2',
    name: 'Book Summary',
    englishName: 'Summary Books Blog',
    pillar: 'Tri thức',
    tagline: 'Tóm tắt sách & ghi chú tinh gọn',
    description:
      'Blog lưu trữ tóm tắt sách, chắt lọc ý tưởng cốt lõi, mô hình tư duy và bài học thực tiễn — hỗ trợ tìm kiếm nhanh, phân loại theo thẻ và bình luận.',
    url: 'https://books-summary.datvu.io.vn/',
    icon: 'book',
    status: 'live',
    version: 'v1.2',
    accent: {
      text: 'text-indigo-700 dark:text-indigo-400',
      bg: 'bg-indigo-50 dark:bg-indigo-950/60',
      border: 'border-indigo-200/80 dark:border-indigo-800/60',
      dot: 'bg-indigo-500',
    },
    deepLinks: [],
  },
  {
    id: 'statistic',
    shortcut: '3',
    name: 'Statistic',
    englishName: 'Vietnam Statistics Platform',
    pillar: 'Dữ liệu',
    tagline: 'Thu thập & tra cứu dữ liệu thống kê từ nhiều nguồn',
    description:
      'Nền tảng tự động crawl, chuẩn hóa và tổng hợp số liệu thống kê Việt Nam từ nhiều nguồn (GSO, World Bank, IMF, UN Comtrade, WHO, FAOSTAT) để tra cứu và trực quan hóa.',
    url: 'https://statistics.datvu.io.vn/',
    icon: 'chart',
    status: 'beta',
    version: 'v0.9',
    accent: {
      text: 'text-sky-700 dark:text-sky-400',
      bg: 'bg-sky-50 dark:bg-sky-950/60',
      border: 'border-sky-200/80 dark:border-sky-800/60',
      dot: 'bg-sky-500',
    },
    deepLinks: [],
  },
  {
    id: 'infogate',
    shortcut: '4',
    name: 'Info-Gate',
    englishName: 'Personal Information Gateway',
    pillar: 'Thông tin',
    tagline: 'Cổng thu thập bài đọc, cảnh báo & ghi chú qua Telegram',
    description:
      'Cổng thông tin cá nhân kết hợp bot Telegram và Web Reader: gửi link bài báo, video YouTube hoặc ghi chú để tự động bóc tách nội dung, tìm kiếm toàn văn, gắn thẻ và nhận cảnh báo chứng khoán.',
    url: 'https://infogate.datvu.io.vn/',
    icon: 'send',
    status: 'live',
    version: 'v1.0',
    accent: {
      text: 'text-amber-700 dark:text-amber-400',
      bg: 'bg-amber-50 dark:bg-amber-950/60',
      border: 'border-amber-200/80 dark:border-amber-800/60',
      dot: 'bg-amber-500',
    },
    deepLinks: [],
  },
]
