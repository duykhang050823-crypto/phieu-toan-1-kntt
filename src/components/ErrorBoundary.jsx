import React from 'react'
import { AlertTriangle, RefreshCw, RotateCcw } from 'lucide-react'

// React ErrorBoundary chống trắng màn hình: hiện thông báo tiếng Việt + 2 nút khôi phục nhanh.
export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null, componentStack: '' }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, info) {
    const stack = info?.componentStack || ''
    this.setState({ componentStack: stack })
    console.error(`[ErrorBoundary:${this.props.zone || 'App'}]`, error)
    if (stack) console.error('Component Stack:', stack)
  }

  handleRecover = () => {
    this.setState({ hasError: false, error: null, componentStack: '' })
    this.props.onRecover?.()
  }

  handleResetStorage = () => {
    try {
      Object.keys(localStorage)
        .filter((k) => k.startsWith('toan1_'))
        .forEach((k) => localStorage.removeItem(k))
    } catch { /* ignore */ }
    window.location.reload()
  }

  render() {
    if (!this.state.hasError) return this.props.children

    const msg = this.state.error?.message || String(this.state.error || 'Lỗi không xác định')
    const compact = !!this.props.compact

    return (
      <div
        role="alert"
        className={`flex flex-col items-center justify-center bg-rose-50/90 text-slate-900 ${compact ? 'rounded-2xl border-2 border-rose-200 p-4 m-2' : 'min-h-[260px] w-full p-6'}`}
      >
        <div className="w-full max-w-md rounded-2xl border border-rose-200 bg-white p-5 shadow-lg">
          <div className="mb-2 flex items-center gap-2 text-rose-700">
            <AlertTriangle size={20} className="flex-none" />
            <h2 className="font-head text-base font-extrabold">
              Khu vực “{this.props.zone || 'Ứng dụng'}” gặp sự cố hiển thị
            </h2>
          </div>
          <p className="mb-3 text-xs font-semibold text-slate-600">
            Rất xin lỗi thầy/cô! Có thể do dữ liệu cũ lưu trong trình duyệt chưa tương thích. Hãy bấm một trong hai nút bên dưới để khôi phục ngay.
          </p>
          <div className="mb-4 max-h-28 overflow-auto rounded-xl bg-slate-100 px-3 py-2 font-mono text-[11px] text-rose-800 whitespace-pre-wrap">
            {msg}
            {this.state.componentStack ? `\n${this.state.componentStack.trim().split('\n').slice(0, 3).join('\n')}` : ''}
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={this.handleRecover}
              className="inline-flex min-h-[38px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-amber-500 px-3 text-xs font-extrabold text-white hover:bg-amber-600"
            >
              <RefreshCw size={14} /> Khôi phục giao diện
            </button>
            <button
              type="button"
              onClick={this.handleResetStorage}
              className="inline-flex min-h-[38px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl border-2 border-rose-300 bg-rose-50 px-3 text-xs font-extrabold text-rose-800 hover:bg-rose-100"
            >
              <RotateCcw size={14} /> Đặt lại dữ liệu mặc định
            </button>
          </div>
        </div>
      </div>
    )
  }
}
