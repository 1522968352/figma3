import { useState, useRef } from "react";
import {
  Bell, Home, BarChart2, ChevronRight, TrendingUp, TrendingDown,
  AlertCircle, Package, ShoppingBag, ImageIcon, FileText, FolderOpen,
  CheckCircle2, Clock, ArrowUpRight, ArrowDownRight, Mic, Play, Pause,
  RefreshCw, Wallet, Sparkles, Star, Zap, Camera,
  ScreenShare, Type, Volume2, Bot,
  Headphones, Store, Megaphone, Plus, Search, ScanLine,
  X, Check, Hash, BarChart, Download, MessageSquare, Newspaper,
  UserCircle, Edit3, LogOut, Shield, Globe, Moon, HelpCircle,
  ChevronDown, ChevronUp, Receipt
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip,
  BarChart as ReBarChart, Bar
} from "recharts";

type Page = "home" | "business" | "ai" | "inventory" | "profile";
type BusinessTab = "sales" | "payment" | "orders" | "report";
type AIMode = "idle" | "listening" | "processing" | "result" | "hosting";
type AIInput = "voice" | "photo" | "screenshot" | "text";

// ── 字体常量 ──────────────────────────────────────────────────────────────
const FONT_CN = '"PingFang SC", "Noto Sans SC", "Microsoft YaHei", sans-serif';
const FONT_NUM = '"DM Mono", "Courier New", monospace';
const FONT_BRAND = '"Nunito", "PingFang SC", sans-serif';

// ── 模拟数据 ───────────────────────────────────────────────────────────────
const salesData = [
  { day: "周一", revenue: 2400, orders: 18 },
  { day: "周二", revenue: 1800, orders: 14 },
  { day: "周三", revenue: 3200, orders: 24 },
  { day: "周四", revenue: 2900, orders: 21 },
  { day: "周五", revenue: 3800, orders: 29 },
  { day: "周六", revenue: 4200, orders: 32 },
  { day: "周日", revenue: 3400, orders: 26 },
];

const todos = [
  { id: 1, type: "debt", text: "Ravi 欠款 ₹500，已逾期 3 天", urgent: true, icon: AlertCircle },
  { id: 2, type: "restock", text: "Type-C 数据线库存不足，需立即补货", urgent: true, icon: Package },
  { id: 3, type: "order", text: "Sunita 的订单待确认处理", urgent: false, icon: ShoppingBag },
  { id: 4, type: "debt", text: "Ramesh 欠款 ₹230，今日到期", urgent: false, icon: Wallet },
  { id: 5, type: "restock", text: "手机壳库存低于 10 件", urgent: false, icon: Package },
];

const orders = [
  { id: "ORD-441", customer: "Priya Sharma", amount: 840, status: "pending", items: "手机壳 ×3，钢化膜 ×2", time: "10分钟前" },
  { id: "ORD-440", customer: "Mohan Lal", amount: 1250, status: "paid", items: "Type-C 数据线 ×5，充电头 ×4", time: "42分钟前" },
  { id: "ORD-439", customer: "Sunita Devi", amount: 320, status: "debt", items: "无线耳机 ×1，数据线 ×3", time: "1小时前" },
  { id: "ORD-438", customer: "Vikram Singh", amount: 560, status: "paid", items: "手机支架 ×2，贴膜 ×2", time: "2小时前" },
  { id: "ORD-437", customer: "Kavya Rao", amount: 190, status: "pending", items: "手机壳 ×4，钢化膜 ×1", time: "3小时前" },
];

const debtors = [
  { name: "Ravi Kumar", amount: 500, days: 3, status: "overdue" },
  { name: "Ramesh Yadav", amount: 230, days: 1, status: "due" },
  { name: "Anita Singh", amount: 750, days: 5, status: "overdue" },
  { name: "Deepak Mehta", amount: 120, days: 0, status: "today" },
];

const inventory = [
  { id: 1, name: "Type-C 数据线", stock: 3, threshold: 20, cost: 80, sold: 96, revenue: 7680, profit: 2880, trend: "hot", unit: "条" },
  { id: 2, name: "手机壳（通用）", stock: 9, threshold: 24, cost: 35, sold: 74, revenue: 2590, profit: 1000, trend: "hot", unit: "个" },
  { id: 3, name: "钢化膜", stock: 11, threshold: 30, cost: 15, sold: 118, revenue: 2360, profit: 590, trend: "hot", unit: "片" },
  { id: 4, name: "无线耳机", stock: 15, threshold: 20, cost: 180, sold: 32, revenue: 9600, profit: 3840, trend: "normal", unit: "个" },
  { id: 5, name: "充电头（20W）", stock: 22, threshold: 30, cost: 60, sold: 55, revenue: 4950, profit: 1650, trend: "normal", unit: "个" },
  { id: 6, name: "手机支架", stock: 38, threshold: 20, cost: 25, sold: 18, revenue: 900, profit: 450, trend: "slow", unit: "个" },
  { id: 7, name: "移动电源 10000mAh", stock: 5, threshold: 12, cost: 220, sold: 14, revenue: 4200, profit: 1120, trend: "hot", unit: "个" },
  { id: 8, name: "防窥膜", stock: 20, threshold: 15, cost: 40, sold: 22, revenue: 1980, profit: 660, trend: "normal", unit: "片" },
];

const recentLogs = [
  { id: 1, type: "voice", text: "卖了 2 副无线耳机给 Kevin，每个 ₹500，未付款", time: "2分钟前", status: "confirmed" },
  { id: 2, type: "photo", text: "导入进货单——Type-C 数据线 ×50，共 ₹4,000", time: "1小时前", status: "confirmed" },
  { id: 3, type: "screenshot", text: "UPI 到账 ₹500 来自 Ravi Kumar，匹配 ORD-431", time: "3小时前", status: "confirmed" },
  { id: 4, type: "text", text: "手机壳 ×5 卖给 Sunita，₹175，赊账", time: "5小时前", status: "confirmed" },
];

// ── 设计令牌（紫色主题） ──────────────────────────────────────────────────
const C = {
  purple: "#5926CC",
  text: "#3D3D3D",
  cream: "#EDE8FA",
  bg: "#F8F5FF",
  white: "#FFFFFF",
  gray: "#8A8A99",
  green: "#00C950",
  blue: "#2B7FFF",
  yellow: "#FFD60A",
  red: "#FF4444",
  border: "rgba(89,38,204,0.1)",
};

// ── 通用组件 ───────────────────────────────────────────────────────────────
function StatusBadge({ status }: { status: string }) {
  const colorMap: Record<string, string> = {
    paid: "bg-green-100 text-green-600",
    pending: "bg-amber-100 text-amber-600",
    debt: "bg-red-100 text-red-500",
    overdue: "bg-red-100 text-red-500",
    due: "bg-amber-100 text-amber-600",
    today: "bg-blue-100 text-blue-600",
    confirmed: "bg-green-100 text-green-600",
  };
  const label: Record<string, string> = {
    paid: "已收款", pending: "待确认", debt: "未付款",
    overdue: "已逾期", due: "即将到期", today: "今日到期", confirmed: "已保存"
  };
  return (
    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${colorMap[status] ?? "bg-gray-100 text-gray-500"}`}
      style={{ fontFamily: FONT_CN }}>
      {label[status] ?? status}
    </span>
  );
}

function StockBar({ stock, threshold }: { stock: number; threshold: number }) {
  const pct = Math.min(100, (stock / threshold) * 100);
  const color = pct < 40 ? "bg-red-400" : pct < 70 ? "bg-amber-400" : "bg-green-400";
  return (
    <div className="h-1.5 w-20 rounded-full overflow-hidden" style={{ background: C.cream }}>
      <div className={`h-full rounded-full ${color}`} style={{ width: `${pct}%` }} />
    </div>
  );
}

function PurpleHeader({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-[-16px] px-4 pb-6 pt-3" style={{ background: C.purple }}>
      {children}
    </div>
  );
}

// ── 首页 ───────────────────────────────────────────────────────────────────
function HomePage() {
  return (
    <div className="flex flex-col pb-8">
      <PurpleHeader>
        <div className="flex items-center justify-between mb-5">
          <div>
            <p className="text-[11px] text-white/60 font-medium mb-0.5" style={{ fontFamily: FONT_CN }}>2025年7月6日 · 周日</p>
            <h1 className="text-[22px] font-bold text-white leading-tight" style={{ fontFamily: FONT_CN }}>
              老板，早上好 👋
            </h1>
            <p className="text-[12px] text-white/70 mt-0.5" style={{ fontFamily: FONT_CN }}>今天生意不错，继续加油！</p>
          </div>
          <button className="relative w-10 h-10 rounded-2xl flex items-center justify-center" style={{ background: "rgba(255,255,255,0.2)" }}>
            <Bell size={18} className="text-white" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#FFD60A] rounded-full border-2 border-white" />
          </button>
        </div>

        <p className="text-[12px] font-bold text-white mb-3" style={{ fontFamily: FONT_CN }}>今日概览</p>
        <div className="grid grid-cols-2 gap-2.5">
          {[
            { label: "今日营收", value: "₹3,400", delta: "+12%", up: true, valueColor: "#FFD60A" },
            { label: "今日订单", value: "26 单", delta: "+4 单", up: true, valueColor: "#7DDFFF" },
            { label: "已收款", value: "₹2,900", delta: "收款率 85%", up: true, valueColor: "#5AE68A" },
            { label: "未收欠款", value: "₹1,600", delta: "4 位客户", up: false, valueColor: "#FF8A8A" },
          ].map((c) => (
            <div key={c.label} className="rounded-2xl p-3 flex flex-col gap-1" style={{ background: "rgba(255,255,255,0.18)" }}>
              <p className="text-[11px] font-medium text-white/70" style={{ fontFamily: FONT_CN }}>{c.label}</p>
              <p className="text-[20px] font-bold leading-none" style={{ color: c.valueColor, fontFamily: FONT_NUM }}>{c.value}</p>
              <div className="flex items-center gap-1 mt-0.5">
                {c.up ? <TrendingUp size={9} className="text-white/60" /> : <TrendingDown size={9} className="text-white/60" />}
                <span className="text-[10px] font-semibold text-white/70" style={{ fontFamily: FONT_CN }}>{c.delta}</span>
              </div>
            </div>
          ))}
        </div>
      </PurpleHeader>

      <div className="flex flex-col gap-5 pt-5">
        {/* AI 今日建议 */}
        <section>
          <div className="rounded-2xl p-4 border" style={{ background: "#F0EEFF", borderColor: "rgba(89,38,204,0.15)" }}>
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5" style={{ background: "rgba(89,38,204,0.1)" }}>
                <Sparkles size={16} style={{ color: C.purple }} />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: C.purple, fontFamily: FONT_CN }}>AI 今日建议</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded-full font-semibold" style={{ background: "rgba(89,38,204,0.1)", color: C.purple, fontFamily: FONT_CN }}>刚刚</span>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: C.text, fontFamily: FONT_CN }}>
                  周末是手机配件销售高峰！建议 30 分钟内发 WhatsApp 群：「数据线买 2 送 1，手机壳 8 折」。上周末多卖了 35%。📱
                </p>
                <button className="mt-2.5 flex items-center gap-1 text-xs font-bold px-3 py-1.5 rounded-xl" style={{ background: C.purple, color: C.white, fontFamily: FONT_CN }}>
                  <Zap size={12} /> 立即执行 <ChevronRight size={12} />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 今日待办 */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[14px] font-bold" style={{ color: C.text, fontFamily: FONT_CN }}>今日待办</h2>
            <span className="text-[11px] font-medium" style={{ color: C.gray, fontFamily: FONT_CN }}>{todos.length} 项任务</span>
          </div>
          <div className="flex flex-col gap-2">
            {todos.map((t) => (
              <div key={t.id} className="flex items-center gap-3 p-3 rounded-xl border"
                style={{ borderColor: t.urgent ? "rgba(255,68,68,0.2)" : C.border, background: t.urgent ? "#FFF5F5" : C.white }}>
                <t.icon size={15} style={{ color: t.urgent ? C.red : C.gray, flexShrink: 0 }} />
                <span className="flex-1 text-[13px]" style={{ color: C.text, fontFamily: FONT_CN }}>{t.text}</span>
                {t.urgent && <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full shrink-0" style={{ background: "#FFE8E8", color: C.red, fontFamily: FONT_CN }}>紧急</span>}
                <ChevronRight size={14} style={{ color: C.gray, flexShrink: 0 }} />
              </div>
            ))}
          </div>
        </section>

        {/* 卖货工具 */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[14px] font-bold" style={{ color: C.text, fontFamily: FONT_CN }}>卖货工具</h2>
            <button className="text-xs font-semibold" style={{ color: C.purple, fontFamily: FONT_CN }}>查看全部</button>
          </div>
          <div className="grid grid-cols-3 gap-2.5">
            {[
              { icon: ImageIcon, label: "海报\n生成", bg: "#F0EEFF", iconColor: C.purple },
              { icon: FileText, label: "文案\n生成", bg: "#EBF3FF", iconColor: C.blue },
              { icon: FolderOpen, label: "素材\n库", bg: "#FFF8E8", iconColor: "#F59E0B" },
            ].map((tool) => (
              <button key={tool.label} className="rounded-2xl p-4 flex flex-col items-center gap-2 active:scale-95 transition-transform border" style={{ background: tool.bg, borderColor: "transparent" }}>
                <tool.icon size={22} style={{ color: tool.iconColor }} />
                <span className="text-[11px] font-bold text-center leading-tight whitespace-pre-line" style={{ color: C.text, fontFamily: FONT_CN }}>{tool.label}</span>
              </button>
            ))}
          </div>
          <div className="mt-2.5 rounded-2xl border p-4 bg-white flex items-center gap-3" style={{ borderColor: C.border }}>
            <div className="w-14 h-14 rounded-xl flex items-center justify-center shrink-0" style={{ background: "#F0EEFF" }}>
              <Star size={20} style={{ color: C.purple }} />
            </div>
            <div className="flex-1">
              <p className="text-xs font-medium" style={{ color: C.gray, fontFamily: FONT_CN }}>最近生成的海报</p>
              <p className="text-[14px] font-bold" style={{ color: C.text, fontFamily: FONT_CN }}>数据线双十一特惠 📱</p>
              <p className="text-[11px]" style={{ color: C.gray, fontFamily: FONT_CN }}>2 天前 · 43 次浏览</p>
            </div>
            <button className="flex items-center gap-1 text-xs font-bold shrink-0" style={{ color: C.purple, fontFamily: FONT_CN }}>
              <RefreshCw size={12} /> 复用
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

// ── 生意页 ─────────────────────────────────────────────────────────────────
function BusinessPage() {
  const [tab, setTab] = useState<BusinessTab>("sales");
  const [reportPlaying, setReportPlaying] = useState(false);
  const [progress, setProgress] = useState(34);

  const tabs: { id: BusinessTab; label: string }[] = [
    { id: "sales", label: "销售数据" },
    { id: "payment", label: "收款/欠款" },
    { id: "orders", label: "订单管理" },
    { id: "report", label: "老板日报" },
  ];

  return (
    <div className="flex flex-col pb-8">
      <PurpleHeader>
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-[11px] text-white/60 mb-0.5" style={{ fontFamily: FONT_CN }}>生意中心</p>
            <h1 className="text-[20px] font-bold text-white" style={{ fontFamily: FONT_CN }}>Ramesh 手机配件店</h1>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full" style={{ background: "rgba(255,255,255,0.2)" }}>
            <span className="w-1.5 h-1.5 bg-[#00C950] rounded-full animate-pulse" />
            <span className="text-[11px] text-white font-semibold" style={{ fontFamily: FONT_CN }}>营业中</span>
          </div>
        </div>

        <div className="flex gap-1 p-1 rounded-2xl" style={{ background: "rgba(255,255,255,0.15)" }}>
          {tabs.map((t) => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className="flex-1 py-1.5 rounded-xl text-[11px] font-bold transition-all duration-200"
              style={{
                background: tab === t.id ? C.white : "transparent",
                color: tab === t.id ? C.purple : "rgba(255,255,255,0.8)",
                fontFamily: FONT_CN
              }}>
              {t.label}
            </button>
          ))}
        </div>
      </PurpleHeader>

      <div className="flex flex-col gap-4 pt-5">
        {/* 销售数据 */}
        {tab === "sales" && (
          <>
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: "本周营收", value: "₹21,700", sub: "+18% 较上周" },
                { label: "日均营收", value: "₹3,100", sub: "↑ 较上周" },
                { label: "最佳单日", value: "周六", sub: "₹4,200" },
              ].map((s) => (
                <div key={s.label} className="rounded-xl p-3 text-center border" style={{ background: C.white, borderColor: C.border }}>
                  <p className="text-[10px] mb-1" style={{ color: C.gray, fontFamily: FONT_CN }}>{s.label}</p>
                  <p className="text-[13px] font-bold" style={{ color: C.purple, fontFamily: FONT_NUM }}>{s.value}</p>
                  <p className="text-[10px] mt-0.5" style={{ color: C.gray, fontFamily: FONT_CN }}>{s.sub}</p>
                </div>
              ))}
            </div>
            <div className="rounded-2xl p-4 border" style={{ background: C.white, borderColor: C.border }}>
              <div className="flex items-center justify-between mb-4">
                <p className="text-[14px] font-bold" style={{ color: C.text, fontFamily: FONT_CN }}>本周营收趋势</p>
                <span className="text-xs font-semibold flex items-center gap-1" style={{ color: C.green }}>
                  <TrendingUp size={12} /> +18%
                </span>
              </div>
              <ResponsiveContainer width="100%" height={140}>
                <AreaChart data={salesData} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
                  <defs>
                    <linearGradient id="bizRevGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#5926CC" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#5926CC" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="day" tick={{ fill: C.gray, fontSize: 10, fontFamily: FONT_CN }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: C.gray, fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${(v / 1000).toFixed(1)}k`} />
                  <Tooltip contentStyle={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: 12, fontSize: 12 }} labelStyle={{ color: C.gray }} formatter={(v: number) => [`₹${v.toLocaleString()}`, "营收"]} />
                  <Area type="monotone" dataKey="revenue" stroke={C.purple} strokeWidth={2} fill="url(#bizRevGrad)" dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="rounded-2xl p-4 border" style={{ background: C.white, borderColor: C.border }}>
              <p className="text-[14px] font-bold mb-4" style={{ color: C.text, fontFamily: FONT_CN }}>每日订单量</p>
              <ResponsiveContainer width="100%" height={110}>
                <ReBarChart data={salesData} margin={{ top: 0, right: 4, bottom: 0, left: -20 }} barSize={20}>
                  <XAxis dataKey="day" tick={{ fill: C.gray, fontSize: 10, fontFamily: FONT_CN }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: C.gray, fontSize: 10 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: 12, fontSize: 12 }} formatter={(v: number) => [v, "订单数"]} />
                  <Bar dataKey="orders" fill={C.blue} radius={[4, 4, 0, 0]} opacity={0.85} />
                </ReBarChart>
              </ResponsiveContainer>
            </div>
            <div className="rounded-2xl p-4 border" style={{ background: C.white, borderColor: C.border }}>
              <p className="text-[14px] font-bold mb-3" style={{ color: C.text, fontFamily: FONT_CN }}>热销商品排行</p>
              <div className="flex flex-col gap-2.5">
                {[
                  { name: "钢化膜", sold: 118, revenue: "₹2,360", pct: 92 },
                  { name: "Type-C 数据线", sold: 96, revenue: "₹7,680", pct: 78 },
                  { name: "手机壳（通用）", sold: 74, revenue: "₹2,590", pct: 64 },
                  { name: "充电头（20W）", sold: 55, revenue: "₹4,950", pct: 45 },
                ].map((item) => (
                  <div key={item.name} className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[13px]" style={{ color: C.text, fontFamily: FONT_CN }}>{item.name}</span>
                      <span className="text-xs font-bold" style={{ color: C.purple, fontFamily: FONT_NUM }}>{item.revenue}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: C.cream }}>
                        <div className="h-full rounded-full" style={{ width: `${item.pct}%`, background: C.purple }} />
                      </div>
                      <span className="text-[10px] w-14 text-right" style={{ color: C.gray, fontFamily: FONT_CN }}>售出 {item.sold}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* 收款/欠款 */}
        {tab === "payment" && (
          <>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl p-4 border" style={{ background: "#F0FAF4", borderColor: "rgba(0,201,80,0.2)" }}>
                <p className="text-[11px] mb-1" style={{ color: C.gray, fontFamily: FONT_CN }}>已收款</p>
                <p className="text-2xl font-bold" style={{ color: C.green, fontFamily: FONT_NUM }}>₹19,450</p>
                <p className="text-[11px] mt-1 flex items-center gap-1 font-semibold" style={{ color: C.green, fontFamily: FONT_CN }}><ArrowUpRight size={10} /> 23 笔</p>
              </div>
              <div className="rounded-2xl p-4 border" style={{ background: "#FFF5F5", borderColor: "rgba(255,68,68,0.2)" }}>
                <p className="text-[11px] mb-1" style={{ color: C.gray, fontFamily: FONT_CN }}>待收欠款</p>
                <p className="text-2xl font-bold" style={{ color: C.red, fontFamily: FONT_NUM }}>₹1,600</p>
                <p className="text-[11px] mt-1 flex items-center gap-1 font-semibold" style={{ color: C.red, fontFamily: FONT_CN }}><ArrowDownRight size={10} /> 4 位欠款客户</p>
              </div>
            </div>
            <div className="rounded-2xl p-4 border" style={{ background: C.white, borderColor: C.border }}>
              <div className="flex items-center justify-between mb-3">
                <p className="text-[14px] font-bold" style={{ color: C.text, fontFamily: FONT_CN }}>收款完成率</p>
                <span className="text-lg font-bold" style={{ color: C.purple, fontFamily: FONT_NUM }}>92.4%</span>
              </div>
              <div className="h-2.5 rounded-full overflow-hidden" style={{ background: C.cream }}>
                <div className="h-full rounded-full" style={{ width: "92.4%", background: `linear-gradient(to right, ${C.purple}, #8B5CF6)` }} />
              </div>
              <p className="text-[11px] mt-2" style={{ color: C.gray, fontFamily: FONT_CN }}>↑ 较上周提升 5.2%</p>
            </div>
            <div className="rounded-2xl border overflow-hidden" style={{ background: C.white, borderColor: C.border }}>
              <div className="flex items-center justify-between p-4" style={{ borderBottom: `1px solid ${C.border}` }}>
                <p className="text-[14px] font-bold" style={{ color: C.text, fontFamily: FONT_CN }}>欠款明细</p>
                <button className="text-xs font-bold" style={{ color: C.purple, fontFamily: FONT_CN }}>一键催收</button>
              </div>
              {debtors.map((d, i) => (
                <div key={d.name} className="flex items-center gap-3 px-4 py-3.5" style={{ borderBottom: i < debtors.length - 1 ? `1px solid ${C.border}` : "none" }}>
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold text-white shrink-0" style={{ background: C.purple }}>
                    {d.name[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-semibold truncate" style={{ color: C.text, fontFamily: FONT_CN }}>{d.name}</p>
                    <p className="text-[11px]" style={{ color: C.gray, fontFamily: FONT_CN }}>{d.days === 0 ? "今日到期" : `已逾期 ${d.days} 天`}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-[13px] font-bold" style={{ color: C.text, fontFamily: FONT_NUM }}>₹{d.amount}</p>
                    <StatusBadge status={d.status} />
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* 订单管理 */}
        {tab === "orders" && (
          <>
            <div className="flex gap-2">
              {["全部", "待确认", "已收款", "未付款"].map((f, i) => (
                <button key={f} className="px-3 py-1.5 rounded-xl text-xs font-bold transition-all"
                  style={{
                    background: i === 0 ? C.purple : C.cream,
                    color: i === 0 ? C.white : C.gray,
                    fontFamily: FONT_CN
                  }}>{f}</button>
              ))}
            </div>
            <div className="flex flex-col gap-2.5">
              {orders.map((o) => (
                <div key={o.id} className="rounded-2xl p-4 border" style={{ background: C.white, borderColor: C.border }}>
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono" style={{ color: C.gray }}>{o.id}</span>
                        <StatusBadge status={o.status} />
                      </div>
                      <p className="text-[13px] font-bold mt-0.5" style={{ color: C.text, fontFamily: FONT_CN }}>{o.customer}</p>
                    </div>
                    <p className="text-[15px] font-bold" style={{ color: C.purple, fontFamily: FONT_NUM }}>₹{o.amount}</p>
                  </div>
                  <p className="text-xs mb-2" style={{ color: C.gray, fontFamily: FONT_CN }}>{o.items}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-[11px]" style={{ color: C.gray, fontFamily: FONT_CN }}><Clock size={11} />{o.time}</div>
                    <div className="flex gap-2">
                      {o.status === "pending" && (
                        <>
                          <button className="text-[11px] font-bold px-2.5 py-1 rounded-lg" style={{ background: "#FFE8E8", color: C.red, fontFamily: FONT_CN }}>拒绝</button>
                          <button className="text-[11px] font-bold px-2.5 py-1 rounded-lg" style={{ background: "#E8FBF0", color: C.green, fontFamily: FONT_CN }}>确认</button>
                        </>
                      )}
                      {o.status === "debt" && <button className="text-[11px] font-bold px-2.5 py-1 rounded-lg" style={{ background: "#EDE8FA", color: C.purple, fontFamily: FONT_CN }}>催款</button>}
                      {o.status === "paid" && <div className="flex items-center gap-1 text-[11px] font-semibold" style={{ color: C.green, fontFamily: FONT_CN }}><CheckCircle2 size={12} /> 已完成</div>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* 老板日报 */}
        {tab === "report" && (
          <>
            <div className="rounded-2xl border overflow-hidden" style={{ background: C.white, borderColor: C.border }}>
              <div className="p-4" style={{ background: `linear-gradient(135deg, ${C.purple} 0%, #7B4FE0 100%)` }}>
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0" style={{ background: "rgba(255,255,255,0.2)" }}>
                    <span className="text-xl">🤖</span>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white uppercase tracking-wider" style={{ fontFamily: FONT_CN }}>老板日报</p>
                    <p className="text-xs text-white/70" style={{ fontFamily: FONT_CN }}>您的 AI 生意伙伴 · 今日</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl" style={{ background: "rgba(255,255,255,0.15)" }}>
                  <button onClick={() => setReportPlaying(!reportPlaying)} className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shrink-0 active:scale-95 transition-transform shadow-md">
                    {reportPlaying ? <Pause size={16} style={{ color: C.purple }} /> : <Play size={16} style={{ color: C.purple, marginLeft: 2 }} />}
                  </button>
                  <div className="flex-1">
                    <div className="h-1.5 rounded-full overflow-hidden cursor-pointer" style={{ background: "rgba(255,255,255,0.3)" }} onClick={() => setProgress(p => Math.min(100, p + 10))}>
                      <div className="h-full bg-white rounded-full transition-all duration-300" style={{ width: `${progress}%` }} />
                    </div>
                    <div className="flex justify-between mt-1.5">
                      <span className="text-[10px] text-white/70 font-mono">1:08</span>
                      <span className="text-[10px] text-white/70 font-mono">3:12</span>
                    </div>
                  </div>
                  <Mic size={14} className="text-white/70 shrink-0" />
                </div>
              </div>
              <div className="p-4">
                <p className="text-[13px] leading-relaxed" style={{ color: C.text, fontFamily: FONT_CN }}>
                  "老板，<span className="font-bold" style={{ color: C.purple }}>今天生意不错！</span>今天赚了 <span className="font-bold" style={{ color: C.purple, fontFamily: FONT_NUM }}>₹3,400</span>，比昨天<span className="font-semibold" style={{ color: C.green }}>多了 ₹400</span>。共接了 <span className="font-bold">26 单</span>，22 单已收款，棒棒的！🎉
                </p>
                <p className="text-[13px] leading-relaxed mt-2.5" style={{ color: C.text, fontFamily: FONT_CN }}>
                  Ravi 那笔 <span className="font-semibold" style={{ color: C.red }}>₹500 已经拖了 3 天</span>——要不要我帮您发一条催款消息？另外 Type-C 数据线只剩 3 条了，建议明早补货 20 条。
                </p>
                <p className="text-[13px] leading-relaxed mt-2.5" style={{ color: C.text, fontFamily: FONT_CN }}>
                  今天卖得最好的是<span className="font-bold" style={{ color: C.purple }}>钢化膜（118 片）</span>！明天可以发个 WhatsApp 群推促销试试。<span style={{ color: "#F59E0B" }}>明天继续加油！🙏</span>"
                </p>
              </div>
            </div>
            <div className="rounded-2xl p-4 border" style={{ background: C.white, borderColor: C.border }}>
              <p className="text-[14px] font-bold mb-3" style={{ color: C.text, fontFamily: FONT_CN }}>根据日报，一键处理</p>
              <div className="flex flex-col gap-2">
                {[
                  { text: "催收 Ravi 欠款（₹500）", icon: AlertCircle, bg: "#FFE8E8", iconColor: C.red },
                  { text: "补货数据线——立即下单", icon: Package, bg: "#FFF8E8", iconColor: "#F59E0B" },
                  { text: "制作手机壳促销海报", icon: Megaphone, bg: "#F0EEFF", iconColor: C.purple },
                ].map((a) => (
                  <button key={a.text} className="flex items-center gap-3 p-3 rounded-xl border active:scale-[0.98] transition-all" style={{ borderColor: C.border, background: C.bg }}>
                    <div className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0" style={{ background: a.bg }}>
                      <a.icon size={14} style={{ color: a.iconColor }} />
                    </div>
                    <span className="flex-1 text-[13px] text-left" style={{ color: C.text, fontFamily: FONT_CN }}>{a.text}</span>
                    <ChevronRight size={14} style={{ color: C.gray, flexShrink: 0 }} />
                  </button>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ── AI 助手页 ──────────────────────────────────────────────────────────────
function AIPage() {
  const [inputMode, setInputMode] = useState<AIInput>("voice");
  const [voiceState, setVoiceState] = useState<AIMode>("idle");
  const [hostingMode, setHostingMode] = useState(false);
  const [textInput, setTextInput] = useState("");
  const [pendingDrafts, setPendingDrafts] = useState(2);
  const [showResult, setShowResult] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleVoicePress = () => {
    if (hostingMode) return;
    setVoiceState("listening"); setShowResult(false);
    timerRef.current = setTimeout(() => {
      setVoiceState("processing");
      setTimeout(() => { setVoiceState("result"); setShowResult(true); }, 1200);
    }, 2500);
  };
  const handleVoiceRelease = () => {
    if (voiceState === "listening") {
      if (timerRef.current) clearTimeout(timerRef.current);
      setVoiceState("processing");
      setTimeout(() => { setVoiceState("result"); setShowResult(true); }, 1200);
    }
  };
  const handleHostingToggle = () => {
    setHostingMode(!hostingMode);
    setVoiceState(!hostingMode ? "hosting" : "idle");
    setShowResult(false);
  };

  const inputTabs: { id: AIInput; icon: typeof Mic; label: string }[] = [
    { id: "voice", icon: Mic, label: "语音" },
    { id: "photo", icon: Camera, label: "拍照" },
    { id: "screenshot", icon: ScanLine, label: "截图" },
    { id: "text", icon: Type, label: "文字" },
  ];

  const voiceActive = voiceState === "listening" || voiceState === "hosting";

  return (
    <div className="flex flex-col pb-8">
      <PurpleHeader>
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-[11px] text-white/60 mb-0.5" style={{ fontFamily: FONT_CN }}>AI 助手</p>
            <h1 className="text-[20px] font-bold text-white" style={{ fontFamily: FONT_CN }}>
              老板好，我是 <span style={{ color: C.yellow }}>小P</span> 👋
            </h1>
          </div>
          {pendingDrafts > 0 && (
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-full" style={{ background: "rgba(255,255,255,0.2)" }} onClick={() => setPendingDrafts(0)}>
              <span className="w-4 h-4 rounded-full text-[9px] font-bold flex items-center justify-center" style={{ background: C.yellow, color: "#3D3D3D" }}>{pendingDrafts}</span>
              <span className="text-[11px] text-white font-semibold" style={{ fontFamily: FONT_CN }}>待审核</span>
            </button>
          )}
        </div>

        <div className="flex gap-1 p-1 rounded-2xl" style={{ background: "rgba(255,255,255,0.15)" }}>
          {inputTabs.map((t) => (
            <button key={t.id} onClick={() => { setInputMode(t.id); setShowResult(false); setVoiceState("idle"); }}
              className="flex-1 py-2 rounded-xl flex flex-col items-center gap-0.5 transition-all duration-200"
              style={{ background: inputMode === t.id ? C.white : "transparent" }}>
              <t.icon size={15} style={{ color: inputMode === t.id ? C.purple : "rgba(255,255,255,0.8)" }} />
              <span className="text-[10px] font-bold" style={{ color: inputMode === t.id ? C.purple : "rgba(255,255,255,0.8)", fontFamily: FONT_CN }}>{t.label}</span>
            </button>
          ))}
        </div>
      </PurpleHeader>

      <div className="flex flex-col gap-4 pt-5">
        {hostingMode && (
          <div className="rounded-2xl p-4 border" style={{ background: "#F0EEFF", borderColor: "rgba(89,38,204,0.2)" }}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: C.purple }}>
                <Headphones size={18} className="text-white" />
              </div>
              <div className="flex-1">
                <p className="text-[13px] font-bold" style={{ color: C.text, fontFamily: FONT_CN }}>高峰期托管模式已开启</p>
                <p className="text-xs" style={{ color: C.gray, fontFamily: FONT_CN }}>小P 正在监听对话并自动生成账单草稿…</p>
              </div>
              <div className="flex gap-1 items-end h-6">
                {[0,1,2,3,4].map((i) => (
                  <div key={i} className="w-0.5 rounded-full animate-pulse" style={{ height: `${8 + i * 3}px`, background: C.purple, animationDelay: `${i * 0.15}s` }} />
                ))}
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between text-[11px]">
              <span style={{ color: C.gray, fontFamily: FONT_CN }}>已捕获 2 条草稿 · 稍后确认</span>
              <button onClick={handleHostingToggle} className="font-bold flex items-center gap-1" style={{ color: C.red, fontFamily: FONT_CN }}><X size={11} /> 结束</button>
            </div>
          </div>
        )}

        {/* 语音模式 */}
        {inputMode === "voice" && (
          <div className="flex flex-col items-center gap-5">
            <div className="w-full rounded-2xl p-5 flex flex-col items-center gap-4 border" style={{ background: C.white, borderColor: C.border }}>
              <div className="flex items-end justify-center gap-1 h-14">
                {Array.from({ length: 28 }).map((_, i) => {
                  const h = voiceActive ? 8 + Math.abs(Math.sin(i * 0.8)) * 28 : 5;
                  return <div key={i} className="w-1 rounded-full transition-all duration-200" style={{ height: `${h}px`, background: voiceActive ? C.purple : C.cream }} />;
                })}
              </div>
              <p className="text-[13px] text-center" style={{ fontFamily: FONT_CN }}>
                {voiceState === "idle" && <span style={{ color: C.gray }}>按住按钮，对<span className="font-bold" style={{ color: C.purple }}>小P</span>说出交易信息</span>}
                {voiceState === "listening" && <span className="font-bold animate-pulse" style={{ color: C.purple }}>正在聆听…请说话</span>}
                {voiceState === "processing" && <span className="font-semibold" style={{ color: "#F59E0B" }}>正在识别交易信息…</span>}
                {voiceState === "result" && <span className="font-bold" style={{ color: C.green }}>✓ 记账成功！</span>}
              </p>
            </div>

            {voiceState === "idle" && (
              <div className="w-full flex flex-col gap-2">
                <p className="text-xs font-bold uppercase tracking-wider" style={{ color: C.gray, fontFamily: FONT_CN }}>试试这样说：</p>
                {[
                  "「你好小P，卖了 2 副无线耳机给 Kevin，单价 ₹500，未付款」",
                  "「今天进了 50 条数据线，总共 ₹4,000」",
                ].map((ex) => (
                  <div key={ex} className="flex items-center gap-3 p-3 rounded-xl border" style={{ background: C.white, borderColor: C.border }}>
                    <Volume2 size={14} style={{ color: C.purple, flexShrink: 0 }} />
                    <span className="text-xs" style={{ color: C.gray, fontFamily: FONT_CN }}>{ex}</span>
                  </div>
                ))}
              </div>
            )}

            <button
              onMouseDown={handleVoicePress} onMouseUp={handleVoiceRelease}
              onTouchStart={handleVoicePress} onTouchEnd={handleVoiceRelease}
              className="w-24 h-24 rounded-full flex items-center justify-center transition-all duration-200 active:scale-95"
              style={{
                background: voiceActive ? C.purple : voiceState === "processing" ? "#F59E0B" : voiceState === "result" ? C.green : C.white,
                border: voiceActive || voiceState !== "idle" ? "none" : `3px solid ${C.purple}`,
                boxShadow: voiceActive ? `0 8px 24px rgba(89,38,204,0.4)` : "0 4px 16px rgba(61,61,61,0.12)"
              }}>
              {voiceState === "processing" ? <RefreshCw size={32} className="text-white animate-spin" />
                : voiceState === "result" ? <Check size={32} className="text-white" />
                : <Mic size={32} style={{ color: voiceActive ? C.white : C.purple }} />}
            </button>
            <p className="text-[11px] font-medium" style={{ color: C.gray, fontFamily: FONT_CN }}>
              {voiceState === "idle" ? "按住说话" : voiceState === "listening" ? "松开即处理" : ""}
            </p>

            <button onClick={handleHostingToggle} className="w-full flex items-center gap-3 p-4 rounded-2xl border transition-all"
              style={{ background: hostingMode ? "#F0EEFF" : C.white, borderColor: hostingMode ? "rgba(89,38,204,0.25)" : C.border }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: hostingMode ? C.purple : C.cream }}>
                <Headphones size={18} style={{ color: hostingMode ? C.white : C.gray }} />
              </div>
              <div className="flex-1 text-left">
                <p className="text-[13px] font-bold" style={{ color: C.text, fontFamily: FONT_CN }}>高峰期 AI 托管模式</p>
                <p className="text-xs" style={{ color: C.gray, fontFamily: FONT_CN }}>小P 自动监听并记录客流高峰期交易</p>
              </div>
              <div className="w-10 h-6 rounded-full transition-all duration-300 flex items-center px-0.5" style={{ background: hostingMode ? C.purple : C.cream, justifyContent: hostingMode ? "flex-end" : "flex-start" }}>
                <div className="w-5 h-5 bg-white rounded-full shadow" />
              </div>
            </button>

            {showResult && (
              <div className="w-full rounded-2xl p-4 border" style={{ background: "#F0FAF4", borderColor: "rgba(0,201,80,0.2)" }}>
                <div className="flex items-center gap-2 mb-3">
                  <CheckCircle2 size={16} style={{ color: C.green }} />
                  <p className="text-[14px] font-bold" style={{ color: C.text, fontFamily: FONT_CN }}>交易已记账</p>
                  <span className="ml-auto text-[10px] px-2 py-0.5 rounded-full font-semibold" style={{ background: "rgba(0,201,80,0.1)", color: C.green, fontFamily: FONT_CN }}>自动保存</span>
                </div>
                <div className="flex flex-col gap-2">
                  {[
                    { label: "客户", value: "Kevin" },
                    { label: "商品", value: "无线耳机 × 2" },
                    { label: "金额", value: "₹1,000" },
                    { label: "付款状态", value: "未付款（赊账）" },
                    { label: "时间", value: "刚刚" },
                  ].map((r) => (
                    <div key={r.label} className="flex items-center justify-between">
                      <span className="text-xs" style={{ color: C.gray, fontFamily: FONT_CN }}>{r.label}</span>
                      <span className="text-xs font-semibold" style={{ color: C.text, fontFamily: r.label === "金额" ? FONT_NUM : FONT_CN }}>{r.value}</span>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2 mt-4">
                  <button className="flex-1 py-2.5 rounded-xl border text-[13px] font-bold" style={{ borderColor: C.border, color: C.gray, fontFamily: FONT_CN }} onClick={() => setShowResult(false)}>修改</button>
                  <button className="flex-1 py-2.5 rounded-xl text-[13px] font-bold text-white" style={{ background: C.purple, fontFamily: FONT_CN }}>确认入账 ✓</button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* 拍照模式 */}
        {inputMode === "photo" && (
          <>
            <div className="rounded-2xl border-2 border-dashed p-8 flex flex-col items-center gap-3" style={{ borderColor: "rgba(89,38,204,0.2)", background: "#F8F5FF" }}>
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ background: C.cream }}>
                <Camera size={28} style={{ color: C.gray }} />
              </div>
              <div className="text-center">
                <p className="text-[14px] font-bold" style={{ color: C.text, fontFamily: FONT_CN }}>拍照或上传图片</p>
                <p className="text-xs mt-1" style={{ color: C.gray, fontFamily: FONT_CN }}>手写账本、进货单据、库存货架、交易凭证</p>
              </div>
              <div className="flex gap-2 mt-1">
                <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-[13px] text-white font-bold" style={{ background: C.purple, fontFamily: FONT_CN }}><Camera size={14} /> 拍照</button>
                <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-[13px] font-bold border" style={{ borderColor: C.border, color: C.text, background: C.white, fontFamily: FONT_CN }}><FolderOpen size={14} /> 相册</button>
              </div>
            </div>
            <div className="rounded-2xl p-4 border" style={{ background: C.white, borderColor: C.border }}>
              <p className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: C.gray, fontFamily: FONT_CN }}>小P 能识别的内容：</p>
              <div className="flex flex-col gap-2">
                {[
                  { icon: FileText, text: "手写账本和记账单据", bg: "#EBF3FF", ic: C.blue },
                  { icon: Receipt, text: "进货单、供应商发票", bg: "#F0EEFF", ic: C.purple },
                  { icon: Package, text: "库存货架标签、盘点清单", bg: "#FFF8E8", ic: "#F59E0B" },
                  { icon: Wallet, text: "收款小票、付款凭证", bg: "#F0FAF4", ic: C.green },
                ].map((item) => (
                  <div key={item.text} className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0" style={{ background: item.bg }}><item.icon size={13} style={{ color: item.ic }} /></div>
                    <span className="text-[13px]" style={{ color: C.text, fontFamily: FONT_CN }}>{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* 截图模式 */}
        {inputMode === "screenshot" && (
          <>
            <div className="rounded-2xl border-2 border-dashed p-6 flex flex-col items-center gap-3" style={{ borderColor: "rgba(43,127,255,0.3)", background: "#F5F8FF" }}>
              <div className="w-16 h-16 rounded-2xl border flex items-center justify-center" style={{ background: "#EBF3FF", borderColor: "rgba(43,127,255,0.2)" }}>
                <ScanLine size={28} style={{ color: C.blue }} />
              </div>
              <div className="text-center">
                <p className="text-[14px] font-bold" style={{ color: C.text, fontFamily: FONT_CN }}>导入 UPI 转账截图</p>
                <p className="text-xs mt-1" style={{ color: C.gray, fontFamily: FONT_CN }}>UPI 短信、PhonePe / GPay 截图、银行转账记录</p>
              </div>
              <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-[13px] font-bold text-white" style={{ background: C.blue, fontFamily: FONT_CN }}>
                <ScreenShare size={14} /> 上传截图
              </button>
            </div>
            <div className="rounded-2xl border overflow-hidden" style={{ background: C.white, borderColor: C.border }}>
              <div className="flex items-center gap-2 px-4 py-3 border-b" style={{ background: "#F0FAF4", borderColor: C.border }}>
                <CheckCircle2 size={14} style={{ color: C.green }} />
                <p className="text-xs font-bold uppercase tracking-wide" style={{ color: C.green, fontFamily: FONT_CN }}>最近匹配 · 刚刚</p>
              </div>
              <div className="p-4 flex flex-col gap-3">
                <div className="flex items-center gap-3 p-3 rounded-xl" style={{ background: C.cream }}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "#F0FAF4" }}><Wallet size={18} style={{ color: C.green }} /></div>
                  <div>
                    <p className="text-xs" style={{ color: C.gray, fontFamily: FONT_CN }}>识别到 UPI 转账</p>
                    <p className="text-[13px] font-bold" style={{ color: C.text, fontFamily: FONT_CN }}>₹500 来自 Ravi Kumar</p>
                    <p className="text-[11px]" style={{ color: C.gray, fontFamily: FONT_CN }}>今日 14:32 · UPI 流水 #8847234</p>
                  </div>
                </div>
                <div className="flex items-center gap-2"><div className="flex-1 h-px" style={{ background: C.border }} /><span className="text-[10px] px-2" style={{ color: C.gray, fontFamily: FONT_CN }}>匹配到</span><div className="flex-1 h-px" style={{ background: C.border }} /></div>
                <div className="flex items-center gap-3 p-3 rounded-xl" style={{ background: C.cream }}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "#EDE8FA" }}><ShoppingBag size={18} style={{ color: C.purple }} /></div>
                  <div>
                    <p className="text-xs" style={{ color: C.gray, fontFamily: FONT_CN }}>对应欠款订单</p>
                    <p className="text-[13px] font-bold" style={{ color: C.text, fontFamily: FONT_CN }}>ORD-431 · Ravi Kumar</p>
                    <p className="text-[11px]" style={{ color: C.gray, fontFamily: FONT_CN }}>无线耳机 × 1 · 逾期 3 天</p>
                  </div>
                </div>
                <button className="w-full py-2.5 rounded-xl text-[13px] text-white font-bold flex items-center justify-center gap-2" style={{ background: C.purple, fontFamily: FONT_CN }}><Check size={14} /> 一键标记已收款</button>
              </div>
            </div>
          </>
        )}

        {/* 文字模式 */}
        {inputMode === "text" && (
          <>
            <div className="rounded-2xl border overflow-hidden" style={{ background: C.white, borderColor: C.border }}>
              <div className="flex items-center gap-2 px-4 py-3 border-b" style={{ borderColor: C.border }}>
                <Bot size={14} style={{ color: C.purple }} />
                <p className="text-xs font-bold" style={{ color: C.text, fontFamily: FONT_CN }}>输入交易信息</p>
              </div>
              <textarea value={textInput} onChange={(e) => setTextInput(e.target.value)}
                placeholder={"例如：「Kevin 买了耳机 ₹700，未付款」\n或：「进了 50 条数据线，₹4,000 总价」"}
                className="w-full bg-transparent px-4 py-3 text-[13px] outline-none resize-none"
                style={{ color: C.text, fontFamily: FONT_CN, minHeight: 100 }}
              />
              <div className="flex items-center justify-between px-4 py-3 border-t" style={{ borderColor: C.border }}>
                <span className="text-[11px]" style={{ color: C.gray, fontFamily: FONT_CN }}>{textInput.length} 字</span>
                <button onClick={() => { if (textInput.trim()) setShowResult(true); }}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl text-[13px] font-bold transition-all"
                  style={{ background: textInput.trim() ? C.purple : C.cream, color: textInput.trim() ? C.white : C.gray, fontFamily: FONT_CN }}>
                  <Sparkles size={13} /> AI 解析
                </button>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-xs font-bold uppercase tracking-wider" style={{ color: C.gray, fontFamily: FONT_CN }}>快捷示例：</p>
              {["Kevin 买耳机 ₹700，赊账", "今天卖了手机壳 ×10，共 ₹350", "Priya 通过 UPI 付了 ₹500"].map((ex) => (
                <button key={ex} onClick={() => setTextInput(ex)} className="text-left p-3 rounded-xl border text-[13px] transition-all"
                  style={{ borderColor: C.border, background: C.white, color: C.gray, fontFamily: FONT_CN }}>{ex}</button>
              ))}
            </div>
            {showResult && textInput.trim() && (
              <div className="rounded-2xl p-4 border" style={{ background: "#F0FAF4", borderColor: "rgba(0,201,80,0.2)" }}>
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles size={14} style={{ color: C.purple }} />
                  <p className="text-[13px] font-bold" style={{ color: C.text, fontFamily: FONT_CN }}>小P 解析完成！</p>
                </div>
                <div className="flex flex-col gap-2">
                  {[{ label: "客户", value: "Kevin" }, { label: "商品", value: "无线耳机 × 1" }, { label: "金额", value: "₹700" }, { label: "付款状态", value: "未付款（赊账）" }].map((r) => (
                    <div key={r.label} className="flex items-center justify-between">
                      <span className="text-xs" style={{ color: C.gray, fontFamily: FONT_CN }}>{r.label}</span>
                      <span className="text-xs font-bold" style={{ color: C.text, fontFamily: FONT_CN }}>{r.value}</span>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2 mt-4">
                  <button className="flex-1 py-2.5 rounded-xl border text-[13px] font-bold" style={{ borderColor: C.border, color: C.gray, fontFamily: FONT_CN }} onClick={() => setShowResult(false)}>修改</button>
                  <button className="flex-1 py-2.5 rounded-xl text-[13px] font-bold text-white" style={{ background: C.purple, fontFamily: FONT_CN }}>确认入账 ✓</button>
                </div>
              </div>
            )}
          </>
        )}

        {/* 最近记账 */}
        <div className="rounded-2xl border overflow-hidden" style={{ background: C.white, borderColor: C.border }}>
          <div className="flex items-center justify-between px-4 py-3 border-b" style={{ borderColor: C.border }}>
            <p className="text-[14px] font-bold" style={{ color: C.text, fontFamily: FONT_CN }}>最近记账</p>
            <button className="text-xs font-semibold" style={{ color: C.purple, fontFamily: FONT_CN }}>查看全部</button>
          </div>
          {recentLogs.map((log, i) => {
            const iconMap: Record<string, typeof Mic> = { voice: Mic, photo: Camera, screenshot: ScanLine, text: Type };
            const bgMap: Record<string, string> = { voice: "#EDE8FA", photo: "#F0EEFF", screenshot: "#EBF3FF", text: "#F0FAF4" };
            const icMap: Record<string, string> = { voice: C.purple, photo: C.purple, screenshot: C.blue, text: C.green };
            const Icon = iconMap[log.type];
            return (
              <div key={log.id} className="flex items-start gap-3 px-4 py-3" style={{ borderBottom: i < recentLogs.length - 1 ? `1px solid ${C.border}` : "none" }}>
                <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5" style={{ background: bgMap[log.type] }}><Icon size={13} style={{ color: icMap[log.type] }} /></div>
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] leading-snug" style={{ color: C.text, fontFamily: FONT_CN }}>{log.text}</p>
                  <p className="text-[11px] mt-0.5" style={{ color: C.gray, fontFamily: FONT_CN }}>{log.time}</p>
                </div>
                <StatusBadge status={log.status} />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ── 库存管理页 ─────────────────────────────────────────────────────────────
function InventoryPage() {
  const [sortBy, setSortBy] = useState<"stock" | "hot" | "profit">("stock");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const sorted = [...inventory]
    .filter(item => item.name.includes(searchQuery))
    .sort((a, b) => sortBy === "stock" ? a.stock - b.stock : sortBy === "hot" ? b.sold - a.sold : b.profit - a.profit);

  const lowStock = inventory.filter(i => i.stock < i.threshold).length;
  const totalValue = inventory.reduce((s, i) => s + i.stock * i.cost, 0);

  return (
    <div className="flex flex-col pb-8">
      <PurpleHeader>
        <div className="flex items-center justify-between mb-1">
          <div>
            <p className="text-[11px] text-white/60 mb-0.5" style={{ fontFamily: FONT_CN }}>库存管理</p>
            <h1 className="text-[20px] font-bold text-white" style={{ fontFamily: FONT_CN }}>货品管控中心</h1>
          </div>
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-full" style={{ background: "rgba(255,255,255,0.2)" }}>
            <Plus size={13} className="text-white" />
            <span className="text-[11px] text-white font-semibold" style={{ fontFamily: FONT_CN }}>新增商品</span>
          </button>
        </div>
      </PurpleHeader>

      <div className="flex flex-col gap-4 pt-5">
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: "库存不足", value: String(lowStock), color: C.red, bg: "#FFF5F5" },
            { label: "商品总数", value: String(inventory.length), color: C.purple, bg: "#F0EEFF" },
            { label: "库存价值", value: `₹${(totalValue / 1000).toFixed(1)}k`, color: C.green, bg: "#F0FAF4" },
          ].map((s) => (
            <div key={s.label} className="rounded-xl p-3 text-center border" style={{ background: s.bg, borderColor: "transparent" }}>
              <p className="text-xl font-bold" style={{ color: s.color, fontFamily: FONT_NUM }}>{s.value}</p>
              <p className="text-[10px] mt-0.5" style={{ color: C.gray, fontFamily: FONT_CN }}>{s.label}</p>
            </div>
          ))}
        </div>

        {lowStock > 0 && (
          <div className="rounded-2xl p-4 border" style={{ background: "#FFF8E8", borderColor: "rgba(245,158,11,0.25)" }}>
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ background: "rgba(245,158,11,0.15)" }}>
                <Sparkles size={15} style={{ color: "#F59E0B" }} />
              </div>
              <div className="flex-1">
                <p className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: "#F59E0B", fontFamily: FONT_CN }}>AI 补货建议</p>
                <p className="text-[13px] leading-relaxed" style={{ color: C.text, fontFamily: FONT_CN }}>
                  <span className="font-bold">Type-C 数据线</span>只剩 3 条，上周卖了 96 条——建议补货
                  <span className="font-bold" style={{ color: C.purple }}> 50 条</span>。手机壳和充电头也需周末前备货。
                </p>
                <button className="mt-2 text-xs font-bold flex items-center gap-1" style={{ color: "#F59E0B", fontFamily: FONT_CN }}>一键下单补货 <ChevronRight size={12} /></button>
              </div>
            </div>
          </div>
        )}

        <div className="flex gap-2">
          <div className="flex-1 flex items-center gap-2 rounded-xl px-3 py-2.5 border" style={{ background: C.white, borderColor: C.border }}>
            <Search size={14} style={{ color: C.gray, flexShrink: 0 }} />
            <input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="搜索商品…"
              className="flex-1 bg-transparent text-[13px] outline-none" style={{ color: C.text, fontFamily: FONT_CN }} />
          </div>
          <div className="flex gap-1 rounded-xl p-1 border" style={{ background: C.white, borderColor: C.border }}>
            {[{ id: "stock" as const, label: "库存" }, { id: "hot" as const, label: "热销" }, { id: "profit" as const, label: "利润" }].map((s) => (
              <button key={s.id} onClick={() => setSortBy(s.id)}
                className="px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all"
                style={{ background: sortBy === s.id ? C.purple : "transparent", color: sortBy === s.id ? C.white : C.gray, fontFamily: FONT_CN }}>
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          {sorted.map((item) => {
            const isLow = item.stock < item.threshold;
            const isCritical = item.stock < item.threshold * 0.4;
            const isExpanded = expandedId === item.id;
            const trendLabel = item.trend === "hot" ? "🔥 热销" : item.trend === "slow" ? "📦 滞销" : "平稳";
            const trendStyle = item.trend === "hot" ? { background: "#FFE8E8", color: C.red } : item.trend === "slow" ? { background: "#EBF3FF", color: C.blue } : { background: C.cream, color: C.gray };
            const borderStyle = isCritical ? "rgba(255,68,68,0.2)" : isLow ? "rgba(245,158,11,0.2)" : C.border;
            const bgStyle = isCritical ? "#FFF5F5" : isLow ? "#FFFBF0" : C.white;

            return (
              <div key={item.id} className="rounded-2xl border overflow-hidden transition-all" style={{ background: bgStyle, borderColor: borderStyle }}>
                <button className="w-full flex items-center gap-3 p-4" onClick={() => setExpandedId(isExpanded ? null : item.id)}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 text-lg" style={{ background: isCritical ? "#FFE8E8" : isLow ? "#FFF8E8" : C.cream }}>
                    {item.trend === "hot" ? "🔥" : item.trend === "slow" ? "📦" : "📊"}
                  </div>
                  <div className="flex-1 text-left min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-[13px] font-bold truncate" style={{ color: C.text, fontFamily: FONT_CN }}>{item.name}</p>
                      <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full shrink-0" style={trendStyle}>{trendLabel}</span>
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <StockBar stock={item.stock} threshold={item.threshold} />
                      <span className="text-[11px] font-semibold" style={{ color: isCritical ? C.red : isLow ? "#F59E0B" : C.gray, fontFamily: FONT_CN }}>
                        {item.stock} / {item.threshold} {item.unit}
                      </span>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-[13px] font-bold" style={{ color: C.purple, fontFamily: FONT_NUM }}>₹{item.profit}</p>
                    <p className="text-[10px]" style={{ color: C.gray, fontFamily: FONT_CN }}>利润</p>
                  </div>
                  {isExpanded ? <ChevronUp size={14} style={{ color: C.gray, flexShrink: 0 }} /> : <ChevronDown size={14} style={{ color: C.gray, flexShrink: 0 }} />}
                </button>
                {isExpanded && (
                  <div className="px-4 pb-4 pt-3" style={{ borderTop: `1px solid ${C.border}` }}>
                    <div className="grid grid-cols-3 gap-3 mb-3">
                      {[
                        { label: "单位成本", value: `₹${item.cost}` },
                        { label: "本周销量", value: `${item.sold}` },
                        { label: "本周营收", value: `₹${item.revenue}` },
                      ].map((d) => (
                        <div key={d.label} className="rounded-xl p-2.5 text-center" style={{ background: C.cream }}>
                          <p className="text-[10px]" style={{ color: C.gray, fontFamily: FONT_CN }}>{d.label}</p>
                          <p className="text-[13px] font-bold mt-0.5" style={{ color: C.text, fontFamily: FONT_NUM }}>{d.value}</p>
                        </div>
                      ))}
                    </div>
                    {isLow && (
                      <button className="w-full py-2.5 rounded-xl text-[13px] font-bold text-white flex items-center justify-center gap-2" style={{ background: C.purple, fontFamily: FONT_CN }}>
                        <Package size={14} /> 立即补货：{item.name}
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ── 个人中心页 ─────────────────────────────────────────────────────────────
function ProfilePage() {
  const [aiName, setAiName] = useState("小P");
  const [editingName, setEditingName] = useState(false);
  const [tempName, setTempName] = useState("小P");
  const [selectedVoice, setSelectedVoice] = useState(1);
  const daysActive = 127;

  const stats = [
    { label: "累计营收", value: "₹2,84,500", delta: "+12% 较上月", color: C.purple, bg: "#F0EEFF" },
    { label: "累计订单", value: "1,847", delta: "+8% 较上月", color: C.blue, bg: "#EBF3FF" },
    { label: "累计收款", value: "₹2,71,200", delta: "收款率 95.3%", color: C.green, bg: "#F0FAF4" },
    { label: "累计利润", value: "₹68,400", delta: "+15% 较上月", color: "#7C5CF6", bg: "#EDE8FA" },
  ];

  const featEntries = [
    { icon: Bot, label: "AI 搭建", sub: `已命名：${aiName} · 当前音色：男声1`, bg: "#F0EEFF", ic: C.purple },
    { icon: Headphones, label: "声纹管理", sub: "重新录入声纹，嘈杂环境也能识别", bg: "#EDE8FA", ic: C.purple },
    { icon: Store, label: "生意模式设置", sub: "手机配件店 · 零售", bg: "#FFF8E8", ic: "#F59E0B" },
    { icon: MessageSquare, label: "催款话术历史", sub: "已生成 12 条催款话术", bg: "#EBF3FF", ic: C.blue },
    { icon: Newspaper, label: "历史日报", sub: "已存档 127 份经营日报", bg: "#F0FAF4", ic: C.green },
    { icon: Download, label: "数据导出", sub: "CSV / Excel · 上次：3 天前", bg: "#F0FAF4", ic: C.green },
  ];

  const settingsEntries = [
    { icon: Bell, label: "消息通知", sub: "催收提醒、待办提醒" },
    { icon: Shield, label: "隐私与数据", sub: "管理您的经营数据" },
    { icon: Globe, label: "语言设置", sub: "中文（简体）" },
    { icon: Moon, label: "外观主题", sub: "亮色模式（默认）" },
    { icon: HelpCircle, label: "帮助与支持", sub: "常见问题、联系我们" },
    { icon: LogOut, label: "退出登录", sub: "Ramesh 手机配件店", danger: true },
  ];

  const voiceOptions = [
    { id: 1, label: "男声 · 标准", emoji: "👨" },
    { id: 2, label: "男声 · 温暖", emoji: "🧔" },
    { id: 3, label: "女声 · 活泼", emoji: "👩" },
    { id: 4, label: "女声 · 知性", emoji: "👱‍♀️" },
  ];

  return (
    <div className="flex flex-col pb-8">
      <div className="mx-[-16px] px-4 pb-8 pt-3" style={{ background: C.purple }}>
        <div className="flex items-center gap-4 mb-5">
          <div className="relative">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl shadow-lg" style={{ background: C.white }}>📱</div>
            <button className="absolute -bottom-1 -right-1 w-6 h-6 rounded-lg flex items-center justify-center" style={{ background: C.cream, border: `1px solid ${C.border}` }}>
              <Edit3 size={11} style={{ color: C.gray }} />
            </button>
          </div>
          <div className="flex-1">
            <p className="text-lg font-bold text-white leading-tight" style={{ fontFamily: FONT_CN }}>Ramesh Kumar</p>
            <p className="text-[13px] text-white/70" style={{ fontFamily: FONT_CN }}>Ramesh 手机配件店</p>
            <div className="flex items-center gap-1.5 mt-1.5">
              <Star size={11} style={{ color: C.yellow, fill: C.yellow }} />
              <span className="text-xs font-bold text-white" style={{ fontFamily: FONT_CN }}>已经营 <span>{daysActive}</span> 天</span>
              <span className="text-[10px] text-white/60" style={{ fontFamily: FONT_CN }}>· 2024年3月起</span>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between px-2">
          {[{ label: "经营天数", value: `${daysActive}天` }, { label: "本月营收", value: "₹21.7k" }, { label: "客户总数", value: "184" }].map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-base font-bold text-white" style={{ fontFamily: FONT_NUM }}>{s.value}</p>
              <p className="text-[10px] text-white/60" style={{ fontFamily: FONT_CN }}>{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-5 pt-5">
        <section>
          <h2 className="text-[14px] font-bold mb-3" style={{ color: C.text, fontFamily: FONT_CN }}>我的经营资产</h2>
          <div className="grid grid-cols-2 gap-3">
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl p-4 border" style={{ background: s.bg, borderColor: "transparent" }}>
                <p className="text-[10px] mb-1" style={{ color: C.gray, fontFamily: FONT_CN }}>{s.label}</p>
                <p className="text-lg font-bold mt-0.5" style={{ color: s.color, fontFamily: FONT_NUM }}>{s.value}</p>
                <p className="text-[11px] mt-1 font-semibold" style={{ color: C.green, fontFamily: FONT_CN }}>{s.delta}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-[14px] font-bold mb-3" style={{ color: C.text, fontFamily: FONT_CN }}>AI 伙伴设置</h2>
          <div className="rounded-2xl border overflow-hidden" style={{ background: C.white, borderColor: C.border }}>
            <div className="p-4" style={{ borderBottom: `1px solid ${C.border}` }}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Hash size={13} style={{ color: C.purple }} />
                  <p className="text-[13px] font-bold" style={{ color: C.text, fontFamily: FONT_CN }}>给 AI 取名</p>
                </div>
                <button onClick={() => { setEditingName(!editingName); setTempName(aiName); }} className="text-xs font-bold" style={{ color: C.purple, fontFamily: FONT_CN }}>{editingName ? "取消" : "修改"}</button>
              </div>
              {editingName ? (
                <div className="flex gap-2">
                  <input value={tempName} onChange={(e) => setTempName(e.target.value)} className="flex-1 rounded-xl px-3 py-2 text-[13px] outline-none border" style={{ background: C.cream, borderColor: "rgba(89,38,204,0.25)", color: C.text, fontFamily: FONT_CN }} placeholder="例如：小P、小宝、小助…" />
                  <button onClick={() => { setAiName(tempName); setEditingName(false); }} className="px-3 py-2 rounded-xl text-[13px] text-white font-bold" style={{ background: C.purple, fontFamily: FONT_CN }}>保存</button>
                </div>
              ) : (
                <div className="flex items-center gap-3 mt-1">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg" style={{ background: "#EDE8FA" }}>🤖</div>
                  <div>
                    <p className="text-[14px] font-bold" style={{ color: C.text, fontFamily: FONT_CN }}>{aiName}</p>
                    <p className="text-[11px]" style={{ color: C.gray, fontFamily: FONT_CN }}>您的 AI 店铺伙伴</p>
                  </div>
                </div>
              )}
              <div className="flex gap-2 mt-3 flex-wrap">
                {["小P", "小宝", "旺财", "豆豆", "阿福"].map((n) => (
                  <button key={n} onClick={() => setAiName(n)}
                    className="px-2.5 py-1 rounded-lg text-xs font-bold border transition-all"
                    style={{ background: aiName === n ? "#EDE8FA" : C.cream, borderColor: aiName === n ? "rgba(89,38,204,0.35)" : "transparent", color: aiName === n ? C.purple : C.gray, fontFamily: FONT_CN }}>
                    {n}
                  </button>
                ))}
              </div>
            </div>
            <div className="p-4">
              <div className="flex items-center gap-2 mb-3">
                <Volume2 size={13} style={{ color: C.purple }} />
                <p className="text-[13px] font-bold" style={{ color: C.text, fontFamily: FONT_CN }}>选择音色</p>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {voiceOptions.map((v) => (
                  <button key={v.id} onClick={() => setSelectedVoice(v.id)}
                    className="flex items-center gap-2 p-2.5 rounded-xl border transition-all"
                    style={{ background: selectedVoice === v.id ? "#EDE8FA" : C.cream, borderColor: selectedVoice === v.id ? "rgba(89,38,204,0.35)" : "transparent" }}>
                    <span className="text-base">{v.emoji}</span>
                    <span className="text-xs font-medium" style={{ color: C.text, fontFamily: FONT_CN }}>{v.label}</span>
                    {selectedVoice === v.id && <Check size={12} style={{ color: C.purple, marginLeft: "auto" }} />}
                  </button>
                ))}
              </div>
              <button className="mt-2.5 w-full flex items-center justify-center gap-2 py-2 rounded-xl border text-xs font-bold" style={{ borderColor: "rgba(89,38,204,0.25)", color: C.purple, background: "#EDE8FA", fontFamily: FONT_CN }}>
                <Play size={12} /> 试听音色
              </button>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-[14px] font-bold mb-3" style={{ color: C.text, fontFamily: FONT_CN }}>工具与历史</h2>
          <div className="rounded-2xl border overflow-hidden" style={{ background: C.white, borderColor: C.border }}>
            {featEntries.map((f, i) => (
              <button key={f.label} className="w-full flex items-center gap-3 px-4 py-3.5 text-left transition-colors"
                style={{ borderBottom: i < featEntries.length - 1 ? `1px solid ${C.border}` : "none" }}>
                <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ background: f.bg }}><f.icon size={16} style={{ color: f.ic }} /></div>
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-semibold" style={{ color: C.text, fontFamily: FONT_CN }}>{f.label}</p>
                  <p className="text-[11px] truncate" style={{ color: C.gray, fontFamily: FONT_CN }}>{f.sub}</p>
                </div>
                <ChevronRight size={14} style={{ color: C.gray, flexShrink: 0 }} />
              </button>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-[14px] font-bold mb-3" style={{ color: C.text, fontFamily: FONT_CN }}>系统设置</h2>
          <div className="rounded-2xl border overflow-hidden" style={{ background: C.white, borderColor: C.border }}>
            {settingsEntries.map((s, i) => (
              <button key={s.label} className="w-full flex items-center gap-3 px-4 py-3.5 text-left transition-colors"
                style={{ borderBottom: i < settingsEntries.length - 1 ? `1px solid ${C.border}` : "none" }}>
                <s.icon size={16} style={{ color: s.danger ? C.red : C.gray, flexShrink: 0 }} />
                <div className="flex-1">
                  <p className="text-[13px] font-medium" style={{ color: s.danger ? C.red : C.text, fontFamily: FONT_CN }}>{s.label}</p>
                  <p className="text-[11px]" style={{ color: C.gray, fontFamily: FONT_CN }}>{s.sub}</p>
                </div>
                <ChevronRight size={14} style={{ color: C.gray, flexShrink: 0 }} />
              </button>
            ))}
          </div>
        </section>

        <p className="text-center text-[10px] pb-2" style={{ color: C.gray, fontFamily: FONT_CN }}>PocketBoss v2.4.1 · 专为印度小微商户打造 ❤️</p>
      </div>
    </div>
  );
}

// ── 根组件 + 手机外框 ──────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState<Page>("home");

  const navItems: { id: Page; icon: typeof Home; label: string; center?: boolean }[] = [
    { id: "home", icon: Home, label: "首页" },
    { id: "business", icon: BarChart2, label: "生意" },
    { id: "ai", icon: Mic, label: "AI", center: true },
    { id: "inventory", icon: Package, label: "库存" },
    { id: "profile", icon: UserCircle, label: "我" },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center p-6" style={{ background: "linear-gradient(135deg, #7B4FE0 0%, #5926CC 50%, #8B5CF6 100%)" }}>
      <div className="relative flex-shrink-0" style={{ width: 375, filter: "drop-shadow(0 32px 64px rgba(26,26,46,0.35))" }}>
        {/* 手机外壳 */}
        <div className="absolute inset-0 rounded-[48px]" style={{ background: "#1A1A2E", padding: 10 }}>
          <div className="absolute right-[-3px] top-28 w-[3px] h-12 rounded-l-sm" style={{ background: "#111122" }} />
          <div className="absolute right-[-3px] top-44 w-[3px] h-8 rounded-l-sm" style={{ background: "#111122" }} />
          <div className="absolute left-[-3px] top-32 w-[3px] h-10 rounded-r-sm" style={{ background: "#111122" }} />
          <div className="absolute left-[-3px] top-48 w-[3px] h-10 rounded-r-sm" style={{ background: "#111122" }} />
        </div>

        {/* 屏幕区域 */}
        <div className="relative overflow-hidden flex flex-col" style={{ margin: 10, borderRadius: 38, height: 780, background: C.bg }}>
          {/* 动态岛 */}
          <div className="absolute top-3 left-1/2 z-20 rounded-full" style={{ transform: "translateX(-50%)", width: 110, height: 28, background: "#1A1A2E" }} />

          {/* 状态栏 */}
          <div className="flex items-center justify-between px-6 shrink-0" style={{ paddingTop: 14, paddingBottom: 8, background: C.purple }}>
            <span className="text-[12px] font-bold text-white" style={{ fontFamily: FONT_NUM }}>9:41</span>
            <div className="flex items-center gap-2">
              <div className="flex items-end gap-0.5">
                {[4, 6, 8, 10].map((h, i) => (
                  <div key={i} className="w-[3px] rounded-sm" style={{ height: h, background: i === 3 ? "rgba(255,255,255,0.3)" : "white" }} />
                ))}
              </div>
              <div className="h-3 w-4 rounded-[2px] border border-white flex items-center px-0.5">
                <div className="h-[6px] w-[10px] rounded-[1px] bg-white" />
              </div>
            </div>
          </div>

          {/* 页面内容 */}
          <div className="flex-1 overflow-y-auto px-4" style={{ scrollbarWidth: "none" }}>
            {page === "home" && <HomePage />}
            {page === "business" && <BusinessPage />}
            {page === "ai" && <AIPage />}
            {page === "inventory" && <InventoryPage />}
            {page === "profile" && <ProfilePage />}
          </div>

          {/* 底部导航 */}
          <div className="shrink-0 px-3 pb-4 pt-1.5 bg-white" style={{ borderTop: `1px solid ${C.border}` }}>
            <div className="flex items-center gap-0.5">
              {navItems.map((n) =>
                n.center ? (
                  <button key={n.id} onClick={() => setPage(n.id)}
                    className="relative -mt-6 flex-shrink-0 w-14 h-14 rounded-2xl flex flex-col items-center justify-center gap-0.5 transition-all duration-200 shadow-lg"
                    style={{ background: page === n.id ? "#7B4FE0" : "#1A1A2E", boxShadow: `0 4px 16px rgba(89,38,204,0.4)` }}>
                    <n.icon size={22} className="text-white" />
                    <span className="text-[9px] font-bold text-white" style={{ fontFamily: FONT_CN }}>AI</span>
                  </button>
                ) : (
                  <button key={n.id} onClick={() => setPage(n.id)}
                    className="flex-1 flex flex-col items-center gap-0.5 py-2 rounded-xl transition-all duration-200">
                    <n.icon size={20} style={{ color: page === n.id ? C.purple : C.gray }} />
                    <span className="text-[9px] font-bold" style={{ color: page === n.id ? C.purple : C.gray, fontFamily: FONT_CN }}>{n.label}</span>
                  </button>
                )
              )}
            </div>
            <div className="flex justify-center mt-2">
              <div className="w-28 h-1 rounded-full" style={{ background: "#1A1A2E" }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
