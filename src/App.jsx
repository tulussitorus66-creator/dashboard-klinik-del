// import { useState, useEffect, useRef, useMemo, useCallback } from 'react'
// import axios from 'axios'
// import {
//   LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
//   XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
//   AreaChart, Area, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis
// } from 'recharts'
// import { Canvas, useFrame } from '@react-three/fiber'
// import { OrbitControls, Float } from '@react-three/drei'

// // ==================== 3D COMPONENTS ====================

// function MedicalCross({ position }) {
//   const meshRef = useRef()
//   useFrame((state) => {
//     if (meshRef.current) {
//       meshRef.current.rotation.y += 0.01
//       meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.1
//     }
//   })
//   return (
//     <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
//       <group ref={meshRef} position={position}>
//         <mesh position={[0, 0, 0]}>
//           <boxGeometry args={[0.3, 1, 0.3]} />
//           <meshStandardMaterial color="#3b82f6" transparent opacity={0.8} />
//         </mesh>
//         <mesh position={[0, 0, 0]}>
//           <boxGeometry args={[1, 0.3, 0.3]} />
//           <meshStandardMaterial color="#3b82f6" transparent opacity={0.8} />
//         </mesh>
//       </group>
//     </Float>
//   )
// }

// function AnimatedHeart({ position }) {
//   const meshRef = useRef()
//   useFrame((state) => {
//     if (meshRef.current) {
//       const scale = 1 + Math.sin(state.clock.elapsedTime * 3) * 0.1
//       meshRef.current.scale.set(scale, scale, scale)
//     }
//   })
//   return (
//     <mesh ref={meshRef} position={position}>
//       <sphereGeometry args={[0.4, 32, 32]} />
//       <meshStandardMaterial color="#ef4444" transparent opacity={0.9} />
//     </mesh>
//   )
// }

// function VirusParticle({ position, color }) {
//   const meshRef = useRef()
//   useFrame(() => {
//     if (meshRef.current) {
//       meshRef.current.rotation.x += 0.01
//       meshRef.current.rotation.y += 0.01
//     }
//   })
//   return (
//     <Float speed={3} rotationIntensity={1} floatIntensity={0.3}>
//       <mesh ref={meshRef} position={position}>
//         <icosahedronGeometry args={[0.25, 1]} />
//         <meshStandardMaterial color={color} transparent opacity={0.7} />
//       </mesh>
//     </Float>
//   )
// }

// function Scene3D({ data }) {
//   const totalPatients = data?.totalPasien || 0
//   return (
//     <>
//       <ambientLight intensity={0.5} />
//       <pointLight position={[10, 10, 10]} />
//       <pointLight position={[-10, -10, -10]} color="#3b82f6" />
//       <MedicalCross position={[-3, 2, -2]} />
//       <MedicalCross position={[3, -2, -2]} />
//       {Array.from({ length: Math.min(totalPatients, 10) }).map((_, i) => (
//         <AnimatedHeart key={i} position={[(i % 5) * 1.5 - 3, Math.floor(i / 5) * 1.5 - 1.5, -1]} />
//       ))}
//       <VirusParticle position={[0, 3, 0]} color="#10b981" />
//       <VirusParticle position={[-2, -3, 1]} color="#f59e0b" />
//       <VirusParticle position={[2, -3, -1]} color="#ef4444" />
//       <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
//     </>
//   )
// }

// // ==================== MODAL COMPONENT ====================

// function PatientDetailModal({ patient, onClose }) {
//   if (!patient) return null
//   return (
//     <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
//       <div className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
//         <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-t-3xl sticky top-0">
//           <div className="flex justify-between items-center">
//             <h2 className="text-2xl font-bold">📋 Detail Pasien</h2>
//             <button onClick={onClose} className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full transition">✕</button>
//           </div>
//         </div>
//         <div className="p-6 space-y-6">
//           <div className="bg-blue-50 p-5 rounded-xl border border-blue-100">
//             <h3 className="font-bold text-lg text-blue-800 mb-4 flex items-center gap-2">👤 Informasi Pribadi</h3>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <InfoItem label="Nama Lengkap" value={patient['Nama Lengkap']} />
//               <InfoItem label="Program Studi" value={patient['Program Studi']} />
//               <InfoItem label="Umur" value={patient['Umur'] ? `${patient['Umur']} tahun` : '-'} />
//               <InfoItem label="Jenis Kelamin" value={patient['Jenis Kelamin']} />
//               <div className="md:col-span-2"><InfoItem label="Asrama" value={patient['Asrama']} /></div>
//             </div>
//           </div>
//           <div className="bg-red-50 p-5 rounded-xl border border-red-100">
//             <h3 className="font-bold text-lg text-red-800 mb-4 flex items-center gap-2">🏥 Data Medis</h3>
//             <div className="space-y-3">
//               <InfoItem label="Diagnosa" value={patient['Diagnosa']} />
//               <InfoItem label="Keluhan Utama" value={patient['Keluhan Utama']} />
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
//                 <InfoCard label="Suhu Tubuh" value={patient['Suhu Tubuh (Jika Diketahui)']} />
//                 <InfoCard label="Tinggi Badan" value={patient['Tinggi Badan (Jika Diketahui)']} />
//               </div>
//             </div>
//           </div>
//           {patient['Obat yang diberikan (Jika Diketahui)'] && (
//             <div className="bg-purple-50 p-5 rounded-xl border border-purple-100">
//               <h3 className="font-bold text-lg text-purple-800 mb-2 flex items-center gap-2">💊 Pengobatan</h3>
//               <p className="text-gray-700">{patient['Obat yang diberikan (Jika Diketahui)']}</p>
//             </div>
//           )}
//           <div className="bg-green-50 p-5 rounded-xl border border-green-100">
//             <h3 className="font-bold text-lg text-green-800 mb-4 flex items-center gap-2">📊 Status & Waktu</h3>
//             <div className="space-y-3">
//               <div className="flex items-center gap-3">
//                 <span className="text-sm text-gray-500">Status Pasien:</span>
//                 <StatusBadge status={patient['Status Pasien']} />
//               </div>
//               <InfoItem label="Waktu Kunjungan" value={patient['Waktu Kunjungan'] || patient['Timestamp']} />
//             </div>
//           </div>
//           {patient['Catatan Tambahan'] && (
//             <div className="bg-orange-50 p-5 rounded-xl border border-orange-100">
//               <h3 className="font-bold text-lg text-orange-800 mb-2 flex items-center gap-2">📝 Catatan Tambahan</h3>
//               <p className="text-gray-700">{patient['Catatan Tambahan']}</p>
//             </div>
//           )}
//         </div>
//         <div className="p-6 border-t bg-gray-50 rounded-b-3xl">
//           <button onClick={onClose} className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 transition font-semibold shadow-lg">Tutup</button>
//         </div>
//       </div>
//     </div>
//   )
// }

// function InfoItem({ label, value }) {
//   return (<div><p className="text-sm text-gray-500 mb-1">{label}</p><p className="font-semibold text-gray-800">{value || '-'}</p></div>)
// }

// function InfoCard({ label, value }) {
//   return (<div className="bg-white p-3 rounded-lg"><p className="text-xs text-gray-500">{label}</p><p className="font-bold text-gray-800">{value || '-'}</p></div>)
// }

// function StatusBadge({ status }) {
//   const statusLower = (status || '').toLowerCase()
//   const config = {
//     'sembuh': { bg: 'bg-green-100', text: 'text-green-700', label: '✅ Sembuh' },
//     'rujuk': { bg: 'bg-red-100', text: 'text-red-700', label: '🚑 Rujuk' },
//     'dalam perawatan': { bg: 'bg-yellow-100', text: 'text-yellow-700', label: '🏥 Dalam Perawatan' }
//   }
//   const { bg, text, label } = Object.entries(config).find(([key]) => statusLower.includes(key))?.[1] || config['dalam perawatan']
//   return <span className={`px-4 py-2 rounded-full text-sm font-bold ${bg} ${text}`}>{status || label}</span>
// }

// // ==================== MAIN APP COMPONENT ====================

// function App() {
//   const [summary, setSummary] = useState(null)
//   const [visits, setVisits] = useState([])
//   const [patients, setPatients] = useState([])
//   const [aiForecast, setAiForecast] = useState(null)
//   const [aiPredictions, setAiPredictions] = useState([])
//   const [loading, setLoading] = useState(true)
//   const [aiLoading, setAiLoading] = useState(false)
//   const [error, setError] = useState(null)
//   const [lastUpdate, setLastUpdate] = useState(null)
//   const [activeTab, setActiveTab] = useState('overview')
//   const [selectedPatient, setSelectedPatient] = useState(null)

//   const COLORS = useMemo(() => ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4'], [])
//   const ASRAMA_COLORS = useMemo(() => ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'], [])

//   const fetchData = useCallback(async () => {
//     try {
//       setLoading(true)
//       const [summaryRes, visitsRes, patientsRes] = await Promise.all([
//         axios.get('/api/summary'),
//         axios.get('/api/daily-visits'),
//         axios.get('/api/patients')
//       ])
//       setSummary(summaryRes.data)
//       setVisits(visitsRes.data)
//       setPatients(patientsRes.data.data || [])
//       setLastUpdate(new Date().toLocaleString('id-ID'))
//       setError(null)
//     } catch (err) {
//       setError('Gagal mengambil data. Pastikan backend berjalan di port 5000.')
//       console.error('Fetch error:', err)
//     } finally {
//       setLoading(false)
//     }
//   }, [])

//   const fetchAIData = useCallback(async () => {
//     try {
//       setAiLoading(true)
//       const [forecastRes, predictionsRes] = await Promise.all([
//         axios.get('/api/ai/forecast-visits?days=7'),
//         axios.get('/api/ai/predict-diseases')
//       ])
//       if (forecastRes.data?.success) setAiForecast(forecastRes.data.data)
//       if (predictionsRes.data?.success) setAiPredictions(predictionsRes.data.data)
//     } catch (err) {
//       console.warn('AI fetch error (non-critical):', err.message)
//     } finally {
//       setAiLoading(false)
//     }
//   }, [])

//   useEffect(() => {
//     fetchData()
//     fetchAIData()
//     const interval = setInterval(() => { fetchData(); fetchAIData() }, 60000)
//     return () => clearInterval(interval)
//   }, [fetchData, fetchAIData])

//   const diseaseData = useMemo(() => {
//     return Object.entries(summary?.penyakitDistribution || {})
//       .map(([name, value]) => ({ name, value }))
//       .sort((a, b) => b.value - a.value).slice(0, 8)
//   }, [summary])

//   const statusData = useMemo(() => {
//     const entries = Object.entries(summary?.statusDistribution || {})
//     return entries.map(([name, value], i) => ({ name, value, fill: COLORS[i % COLORS.length] }))
//   }, [summary, COLORS])

//   const asramaData = useMemo(() => {
//     const count = {}
//     patients.forEach(p => { const a = p['Asrama'] || 'Tidak Diketahui'; count[a] = (count[a] || 0) + 1 })
//     const total = patients.length || 1
//     return Object.entries(count).map(([name, value]) => ({
//       name, value, percentage: ((value / total) * 100).toFixed(1)
//     })).sort((a, b) => b.value - a.value)
//   }, [patients])

//   const recoveryRate = useMemo(() => {
//     if (!summary?.totalPasien) return 0
//     return ((summary.statusDistribution?.Sembuh || 0) / summary.totalPasien * 100).toFixed(1)
//   }, [summary])

//   const healthMetrics = useMemo(() => [
//     { subject: 'Total Pasien', A: summary?.totalPasien || 0, fullMark: 100 },
//     { subject: 'Sembuh', A: summary?.statusDistribution?.Sembuh || 0, fullMark: 100 },
//     { subject: 'Rawat', A: summary?.statusDistribution?.['Dalam Perawatan'] || 0, fullMark: 100 },
//     { subject: 'Kunjungan', A: visits.slice(-1)[0]?.count || 0, fullMark: 50 },
//     { subject: 'Diagnosa', A: diseaseData.length, fullMark: 10 }
//   ], [summary, visits, diseaseData])

//   const forecastChartData = useMemo(() => {
//     if (!aiForecast?.dates) return []
//     return aiForecast.dates.map((date, i) => ({
//       date,
//       predicted: aiForecast.predictions?.[i] || 0,
//       lower: aiForecast.confidenceInterval?.[i]?.lower || 0,
//       upper: aiForecast.confidenceInterval?.[i]?.upper || 0
//     }))
//   }, [aiForecast])

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-20 w-20 border-b-4 border-blue-600 mx-auto"></div>
//           <p className="mt-4 text-xl text-gray-700 font-semibold">Memuat dashboard...</p>
//         </div>
//       </div>
//     )
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
//       {selectedPatient && <PatientDetailModal patient={selectedPatient} onClose={() => setSelectedPatient(null)} />}

//       {/* Header */}
//       <header className="bg-white/80 backdrop-blur-md shadow-lg border-b border-blue-100 sticky top-0 z-50">
//         <div className="max-w-7xl mx-auto px-6 py-4">
//           <div className="flex justify-between items-center">
//             <div className="flex items-center space-x-4">
//               <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-3 rounded-xl shadow-lg">
//                 <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
//                 </svg>
//               </div>
//               <div>
//                 <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">🏥 Dashboard Klinik Del</h1>
//                 <p className="text-xs md:text-sm text-gray-500 mt-1">📅 Update: {lastUpdate || '-'} | 🔄 Auto-refresh 60s</p>
//               </div>
//             </div>
//             <button onClick={fetchData} className="px-4 md:px-6 py-2 md:py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 transition shadow-lg text-sm md:text-base">🔄 Refresh</button>
//           </div>
//         </div>
//       </header>

//       {error && (
//         <div className="max-w-7xl mx-auto px-6 mt-4">
//           <div className="bg-red-50 border-l-4 border-red-500 text-red-700 px-4 py-3 rounded-lg shadow">
//             <p className="font-semibold">⚠️ {error}</p>
//           </div>
//         </div>
//       )}

//       <main className="max-w-7xl mx-auto px-4 md:px-6 py-6">
//         {/* Tabs */}
//         <div className="flex flex-wrap gap-2 mb-6 bg-white/60 backdrop-blur p-2 rounded-2xl shadow">
//           {[
//             { id: 'overview', label: '📊 Overview' },
//             { id: 'ai', label: '🤖 AI Analytics' },
//             { id: 'patients', label: '👥 Patients' },
//             { id: '3d', label: '🎨 3D View' }
//           ].map(tab => (
//             <button key={tab.id} onClick={() => setActiveTab(tab.id)}
//               className={`flex-1 min-w-[100px] px-4 py-2 rounded-xl font-medium transition text-sm ${
//                 activeTab === tab.id ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow' : 'text-gray-600 hover:bg-white/80'
//               }`}>
//               {tab.label}
//             </button>
//           ))}
//         </div>

//         {/* OVERVIEW TAB */}
//         {activeTab === 'overview' && (
//           <div className="space-y-6">
//             {/* KPI Cards */}
//             <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
//               <KpiCard title="Total Pasien" value={summary?.totalPasien || 0} icon="👥" color="from-blue-500 to-blue-600" />
//               <KpiCard title="Kesembuhan" value={`${recoveryRate}%`} icon="✅" color="from-green-500 to-green-600" />
//               <KpiCard title="Dalam Rawat" value={summary?.statusDistribution?.['Dalam Perawatan'] || 0} icon="🏥" color="from-yellow-500 to-yellow-600" />
//               <KpiCard title="Hari Ini" value={visits.slice(-1)[0]?.count || 0} icon="📅" color="from-purple-500 to-purple-600" />
//             </div>

//             {/* Summary Boxes */}
//             <div className="bg-white/80 backdrop-blur rounded-2xl shadow p-6">
//               <h2 className="text-xl font-bold text-gray-800 mb-4">📋 Ringkasan Data</h2>
//               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                 <SummaryBox title="Status Pasien" data={[
//                   { label: 'Sembuh', value: summary?.statusDistribution?.Sembuh || 0, color: 'bg-green-500' },
//                   { label: 'Dalam Perawatan', value: summary?.statusDistribution?.['Dalam Perawatan'] || 0, color: 'bg-yellow-500' },
//                   { label: 'Rujuk', value: summary?.statusDistribution?.Rujuk || 0, color: 'bg-red-500' }
//                 ]} />
                
//                 <SummaryBox title="Top Diagnosa" data={diseaseData.slice(0,3).map((d,i) => ({
//                   label: d.name,
//                   value: d.value,
//                   color: `bg-${['blue','green','purple'][i]}-500`
//                 }))} />
                
//                 <SummaryBox title="Statistik Kunjungan" data={[
//                   { label: 'Rata-rata', value: visits.length ? Math.round(visits.reduce((a,b)=>a+b.count,0)/visits.length) : 0, color: 'bg-blue-500' },
//                   { label: 'Maksimal', value: Math.max(...visits.map(v=>v.count),0), color: 'bg-purple-500' },
//                   { label: 'Total 14H', value: visits.reduce((a,b)=>a+b.count,0), color: 'bg-green-500' }
//                 ]} />
//               </div>
//             </div>   

//             {/* Charts Row 1 */}
//             <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
//               <ChartCard title="📈 Tren Kunjungan (14 Hari)" height={250}>
//                 <ResponsiveContainer width="100%" height="100%">
//                   <AreaChart data={visits}>
//                     <defs><linearGradient id="colorVisit" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/><stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/></linearGradient></defs>
//                     <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
//                     <XAxis dataKey="date" angle={-45} textAnchor="end" height={70} tick={{fontSize:10}} />
//                     <YAxis tick={{fontSize:10}} />
//                     <Tooltip contentStyle={{fontSize:'11px',borderRadius:'8px'}} />
//                     <Area type="monotone" dataKey="count" stroke="#3b82f6" strokeWidth={2} fill="url(#colorVisit)" />
//                   </AreaChart>
//                 </ResponsiveContainer>
//               </ChartCard>

//               <ChartCard title="🦠 Top 8 Diagnosa" height={250}>
//                 <ResponsiveContainer width="100%" height="100%">
//                   <PieChart>
//                     <Pie data={diseaseData} cx="50%" cy="50%" labelLine={false} label={({name,percent})=>`${name} ${(percent*100).toFixed(0)}%`} outerRadius={70} dataKey="value">
//                       {diseaseData.map((e,i)=><Cell key={i} fill={COLORS[i%COLORS.length]}/>)}
//                     </Pie>
//                     <Tooltip contentStyle={{fontSize:'11px'}} />
//                   </PieChart>
//                 </ResponsiveContainer>
//               </ChartCard>
//             </div>

//             {/* Charts Row 2 */}
//             <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
//               <ChartCard title="🏠 Distribusi Asrama (TVI)" height={250}>
//                 <ResponsiveContainer width="100%" height="100%">
//                   <PieChart>
//                     <Pie data={asramaData} cx="50%" cy="50%" labelLine={false} label={({name,percentage})=>`${name} ${percentage}%`} outerRadius={70} dataKey="value">
//                       {asramaData.map((e,i)=><Cell key={i} fill={ASRAMA_COLORS[i%ASRAMA_COLORS.length]}/>)}
//                     </Pie>
//                     <Tooltip formatter={(v,n,p)=>[`${v} pasien (${p.payload.percentage}%)`,p.payload.name]} contentStyle={{fontSize:'11px'}} />
//                   </PieChart>
//                 </ResponsiveContainer>
//               </ChartCard>

//               <ChartCard title="📊 Status Pasien" height={250}>
//                 <ResponsiveContainer width="100%" height="100%">
//                   <BarChart data={statusData}>
//                     <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
//                     <XAxis dataKey="name" tick={{fontSize:10}} />
//                     <YAxis tick={{fontSize:10}} />
//                     <Tooltip contentStyle={{fontSize:'11px',borderRadius:'8px'}} />
//                     <Bar dataKey="value" radius={[5,5,0,0]}>{statusData.map((e,i)=><Cell key={i} fill={e.fill}/>)}</Bar>
//                   </BarChart>
//                 </ResponsiveContainer>
//               </ChartCard>
//             </div>
//           </div>
//         )}

//         {/* AI ANALYTICS TAB - PERBAIKAN JUDUL DISINI */}
//         {activeTab === 'ai' && (
//           <div className="space-y-6">
//             <div className="bg-white/80 backdrop-blur rounded-2xl shadow p-6">
//               <div className="flex justify-between items-center mb-4">
//                 <h2 className="text-xl font-bold text-gray-800">🤖 AI Forecasting Kunjungan</h2>
//                 <button onClick={fetchAIData} disabled={aiLoading} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 text-sm">
//                   {aiLoading ? '⏳ Loading...' : '🔄 Refresh AI'}
//                 </button>
//               </div>
//               {aiForecast ? (
//                 <>
//                   <div className="grid grid-cols-3 gap-4 mb-4">
//                     <StatMini label="Avg Harian" value={aiForecast.metrics?.averageDaily || 0} />
//                     <StatMini label="Trend" value={aiForecast.metrics?.trend === 'increasing' ? '📈 Naik' : aiForecast.metrics?.trend === 'decreasing' ? '📉 Turun' : '➡️ Stabil'} />
//                     <StatMini label="Confidence" value={`${aiForecast.metrics?.confidence || 0}%`} />
//                   </div>
//                   <div className="h-64">
//                     <ResponsiveContainer width="100%" height="100%">
//                       <AreaChart data={forecastChartData}>
//                         <CartesianGrid strokeDasharray="3 3" />
//                         <XAxis dataKey="date" angle={-45} textAnchor="end" height={70} tick={{fontSize:10}} />
//                         <YAxis tick={{fontSize:10}} />
//                         <Tooltip contentStyle={{fontSize:'11px'}} />
//                         <Area type="monotone" dataKey="predicted" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} name="Prediksi" />
//                         <Area type="monotone" dataKey="upper" stroke="#10b981" strokeDasharray="5 5" fill="none" name="Upper" />
//                         <Area type="monotone" dataKey="lower" stroke="#ef4444" strokeDasharray="5 5" fill="none" name="Lower" />
//                       </AreaChart>
//                     </ResponsiveContainer>
//                   </div>
//                   <div className="mt-4 bg-blue-50 p-4 rounded-lg">
//                     <p className="text-sm text-blue-700">
//                       {aiForecast.metrics?.trend === 'increasing' && '⚠️ Kunjungan diprediksi meningkat. Siapkan tenaga medis tambahan.'}
//                       {aiForecast.metrics?.trend === 'decreasing' && '✅ Kunjungan diprediksi menurun. Pertahankan kualitas layanan.'}
//                       {aiForecast.metrics?.trend === 'stable' && '➡️ Kunjungan stabil. Pertahankan kinerja saat ini.'}
//                     </p>
//                   </div>
//                 </>
//               ) : (
//                 <div className="text-center py-8 text-gray-500">
//                   <p>🔄 Memuat data AI...</p>
//                   <p className="text-xs mt-2">Pastikan endpoint /api/ai/forecast-visits tersedia di backend</p>
//                 </div>
//               )}
//             </div>

//             {/* ✅ PERBAIKAN: Judul diubah dari "Prediksi Penyakit" menjadi "Prediksi Diagnosa" */}
//             <div className="bg-white/80 backdrop-blur rounded-2xl shadow p-6">
//               <h2 className="text-xl font-bold text-gray-800 mb-4">🦠 Prediksi Diagnosa (Early Warning)</h2>
//               {aiPredictions?.length > 0 ? (
//                 <div className="space-y-3">
//                   {aiPredictions.map((item,i)=>(
//                     <div key={i} className={`p-4 rounded-lg border-l-4 ${item.riskLevel==='high'?'bg-red-50 border-red-500':item.riskLevel==='medium'?'bg-yellow-50 border-yellow-500':'bg-green-50 border-green-500'}`}>
//                       <div className="flex justify-between items-start">
//                         <div>
//                           <h4 className="font-bold">{item.disease}</h4>
//                           <p className="text-sm text-gray-600 mt-1">{item.recommendation}</p>
//                         </div>
//                         <div className="text-right">
//                           <span className={`px-3 py-1 rounded-full text-xs font-bold ${item.riskLevel==='high'?'bg-red-200 text-red-800':item.riskLevel==='medium'?'bg-yellow-200 text-yellow-800':'bg-green-200 text-green-800'}`}>
//                             {item.riskLevel?.toUpperCase()}
//                           </span>
//                           <p className="text-xs mt-1">{item.recentCases} kasus (7 hari)</p>
//                           <p className={`text-xs font-bold ${item.growthRate>0?'text-red-600':'text-green-600'}`}>{item.growthRate>0?'↑':'↓'} {Math.abs(item.growthRate)}%</p>
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               ) : (
//                 <p className="text-gray-500 text-center py-4">Tidak ada prediksi diagnosa yang perlu diwaspadai</p>
//               )}
//             </div>
//           </div>
//         )}

//         {/* PATIENTS TAB */}
//         {activeTab === 'patients' && (
//           <div className="bg-white/80 backdrop-blur rounded-2xl shadow p-6">
//             <h2 className="text-xl font-bold text-gray-800 mb-4">👥 10 Pasien Terakhir</h2>
//             <div className="overflow-x-auto">
//               <table className="min-w-full text-sm">
//                 <thead>
//                   <tr className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
//                     <th className="px-4 py-3 text-left rounded-tl-lg">No</th>
//                     <th className="px-4 py-3 text-left">Tanggal</th>
//                     <th className="px-4 py-3 text-left">Nama</th>
//                     <th className="px-4 py-3 text-left hidden md:table-cell">Prodi</th>
//                     <th className="px-4 py-3 text-left">Diagnosa</th>
//                     <th className="px-4 py-3 text-left">Status</th>
//                     <th className="px-4 py-3 text-left rounded-tr-lg">Aksi</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {patients.length === 0 ? (
//                     <tr><td colSpan="7" className="text-center py-8 text-gray-500">📭 Belum ada data</td></tr>
//                   ) : patients.slice(0,10).map((p,i)=>{
//                     const nama = p['Nama Lengkap'] || 'Anonim'
//                     const prodi = p['Program Studi'] || '-'
//                     const diagnosa = p['Diagnosa'] || '-'
//                     const statusRaw = p['Status Pasien'] || 'Dalam Perawatan'
//                     const tanggal = (p['Waktu Kunjungan'] || p['Timestamp'] || '-').split(' ')[0]
//                     return (
//                       <tr key={i} className={`border-b hover:bg-blue-50 ${i%2===0?'bg-white':'bg-gray-50'}`}>
//                         <td className="px-4 py-3 font-medium text-gray-500">{i+1}</td>
//                         <td className="px-4 py-3">{tanggal}</td>
//                         <td className="px-4 py-3 font-medium">{nama}</td>
//                         <td className="px-4 py-3 hidden md:table-cell">{prodi}</td>
//                         <td className="px-4 py-3">{diagnosa}</td>
//                         <td className="px-4 py-3"><StatusBadge status={statusRaw}/></td>
//                         <td className="px-4 py-3"><button onClick={()=>setSelectedPatient(p)} className="px-3 py-1 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded text-xs">👁️ Detail</button></td>
//                       </tr>
//                     )
//                   })}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         )}

//         {/* 3D VIEW TAB */}
//         {activeTab === '3d' && (
//           <div className="bg-white/80 backdrop-blur rounded-2xl shadow p-6">
//             <h2 className="text-xl font-bold text-gray-800 mb-4">🎨 Visualisasi 3D</h2>
//             <div className="h-72 bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl">
//               <Canvas camera={{position:[0,0,8],fov:45}}>
//                 <Scene3D data={summary} />
//               </Canvas>
//             </div>
//             <div className="mt-4 grid grid-cols-3 gap-3 text-xs">
//               <div className="bg-blue-50 p-3 rounded-lg"><p className="font-semibold text-blue-800">💙 Palang</p><p className="text-gray-600">Layanan Klinik</p></div>
//               <div className="bg-red-50 p-3 rounded-lg"><p className="font-semibold text-red-800">❤️ Jantung</p><p className="text-gray-600">Jumlah Pasien</p></div>
//               <div className="bg-green-50 p-3 rounded-lg"><p className="font-semibold text-green-800">🦠 Virus</p><p className="text-gray-600">Jenis Penyakit</p></div>
//             </div>
//           </div>
//         )}
//       </main>

//       <footer className="bg-white/80 backdrop-blur border-t border-blue-100 mt-8">
//         <div className="max-w-7xl mx-auto px-6 py-4 text-center text-gray-600 text-sm">
//           <p className="font-semibold">Dashboard Klinik Del © {new Date().getFullYear()}</p>
//           <p>Built with React + Recharts + Three.js | Teknik Visualisasi Data</p>
//         </div>
//       </footer>
//     </div>
//   )
// }

// // ==================== REUSABLE COMPONENTS ====================

// function KpiCard({ title, value, icon, color }) {
//   return (
//     <div className={`bg-gradient-to-br ${color} p-0.5 rounded-2xl shadow`}>
//       <div className="bg-white rounded-xl p-4 h-full">
//         <div className="flex justify-between items-start">
//           <div><p className="text-xs text-gray-500">{title}</p><p className="text-2xl md:text-3xl font-bold mt-1">{value}</p></div>
//           <div className="text-2xl">{icon}</div>
//         </div>
//       </div>
//     </div>
//   )
// }

// function ChartCard({ title, children, height = 250 }) {
//   return (
//     <div className="bg-white/80 backdrop-blur rounded-2xl shadow p-4" style={{height:`${height}px`}}>
//       <h3 className="text-base font-bold text-gray-800 mb-2">{title}</h3>
//       {children}
//     </div>
//   )
// }

// function SummaryBox({ title, data }) {
//   return (
//     <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl p-4 border border-blue-100">
//       <h4 className="font-bold text-gray-800 mb-3 text-sm">{title}</h4>
//       <div className="space-y-2">
//         {data.map((item,i)=>(
//           <div key={i} className="flex items-center justify-between text-sm">
//             <div className="flex items-center"><div className={`w-2.5 h-2.5 rounded-full ${item.color} mr-2`}></div><span className="text-gray-700">{item.label}</span></div>
//             <span className="font-bold">{item.value}</span>
//           </div>
//         ))}
//       </div>
//     </div>
//   )
// }

// function StatMini({ label, value }) {
//   return <div className="bg-blue-50 p-3 rounded-lg text-center"><p className="text-xs text-gray-600">{label}</p><p className="text-lg font-bold text-blue-800">{value}</p></div>
// }

// export default App

import { useState, useEffect, useRef, useMemo, useCallback } from 'react'
import axios from 'axios'
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  AreaChart, Area, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis
} from 'recharts'

// ==================== PALET WARNA KONSISTEN ====================
const DISEASE_COLORS = [
  '#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6',
  '#ec4899', '#06b6d4', '#f97316', '#84cc16', '#14b8a6',
  '#a855f7', '#e11d48', '#0ea5e9', '#65a30d', '#d946ef'
];

const ASRAMA_COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6','#d946ef','#0ea5e9'];

const getDiseaseColor = (name) => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return DISEASE_COLORS[Math.abs(hash) % DISEASE_COLORS.length];
};

// ==================== HELPER: Custom Label untuk Top Diagnosa ====================
const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, name }) => {
  const RADIAN = Math.PI / 180
  const radius = outerRadius + 15; 
  const x = cx + radius * Math.cos(-midAngle * RADIAN)
  const y = cy + radius * Math.sin(-midAngle * RADIAN)
  const color = getDiseaseColor(name);

  return (
    <text x={x} y={y} fill={color} textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central" fontSize="10" fontWeight="600">
      <title>{name}</title>
      {name} ({(percent * 100).toFixed(0)}%)
    </text>
  )
}

// ==================== HELPER: Custom Label untuk Distribusi Asrama ====================
const renderAsramaLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, name, index }) => {
  const RADIAN = Math.PI / 180
  const radius = outerRadius + 15;
  const x = cx + radius * Math.cos(-midAngle * RADIAN)
  const y = cy + radius * Math.sin(-midAngle * RADIAN)
  const color = ASRAMA_COLORS[index % ASRAMA_COLORS.length];

  return (
    <text x={x} y={y} fill={color} textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central" fontSize="11" fontWeight="600">
      {name} ({(percent * 100).toFixed(0)}%)
    </text>
  )
}

// ==================== MODAL COMPONENT ====================
function PatientDetailModal({ patient, onClose }) {
  if (!patient) return null
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn" onClick={onClose}>
      <div className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto animate-slideUp" onClick={(e) => e.stopPropagation()}>
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 rounded-t-3xl sticky top-0">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold flex items-center gap-2"><span>📋</span> Detail Pasien</h2>
            <button onClick={onClose} className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full transition flex items-center justify-center backdrop-blur-sm"><span className="text-xl">✕</span></button>
          </div>
        </div>
        <div className="p-6 space-y-6">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-5 rounded-2xl border border-blue-100">
            <h3 className="font-bold text-lg text-blue-800 mb-4 flex items-center gap-2"><span>👤</span> Informasi Pribadi</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InfoItem label="Nama Lengkap" value={patient['Nama Lengkap']} />
              <InfoItem label="Program Studi" value={patient['Program Studi']} />
              <InfoItem label="Umur" value={patient['Umur'] ? `${patient['Umur']} tahun` : '-'} />
              <InfoItem label="Jenis Kelamin" value={patient['Jenis Kelamin']} />
              <div className="md:col-span-2"><InfoItem label="Asrama" value={patient['Asrama']} /></div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-red-50 to-pink-50 p-5 rounded-2xl border border-red-100">
            <h3 className="font-bold text-lg text-red-800 mb-4 flex items-center gap-2"><span>🏥</span> Data Medis</h3>
            <div className="space-y-3">
              <InfoItem label="Diagnosa" value={patient['Diagnosa']} />
              <InfoItem label="Keluhan Utama" value={patient['Keluhan Utama']} />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
                {/* ✅ PERBAIKAN: Menambahkan satuan °C untuk suhu tubuh */}
                <InfoCard 
                  label="Suhu Tubuh" 
                  value={patient['Suhu Tubuh (Jika Diketahui)'] ? `${patient['Suhu Tubuh (Jika Diketahui)']} °C` : '-'} 
                />
                {/* ✅ PERBAIKAN: Menambahkan satuan cm untuk tinggi badan */}
                <InfoCard 
                  label="Tinggi Badan" 
                  value={patient['Tinggi Badan (Jika Diketahui)'] ? `${patient['Tinggi Badan (Jika Diketahui)']} cm` : '-'} 
                />
              </div>
            </div>
          </div>
          {patient['Obat yang diberikan (Jika Diketahui)'] && (
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-5 rounded-2xl border border-purple-100">
              <h3 className="font-bold text-lg text-purple-800 mb-2 flex items-center gap-2"><span>💊</span> Pengobatan</h3>
              <p className="text-gray-700 bg-white/50 p-3 rounded-xl">{patient['Obat yang diberikan (Jika Diketahui)']}</p>
            </div>
          )}
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-5 rounded-2xl border border-green-100">
            <h3 className="font-bold text-lg text-green-800 mb-4 flex items-center gap-2"><span>📊</span> Status & Waktu</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 bg-white/50 p-3 rounded-xl">
                <span className="text-sm text-gray-600">Status Pasien:</span>
                <StatusBadge status={patient['Status Pasien']} />
              </div>
              <InfoItem label="Waktu Kunjungan" value={patient['Waktu Kunjungan'] || patient['Timestamp']} />
            </div>
          </div>
          {patient['Catatan Tambahan'] && (
            <div className="bg-gradient-to-br from-orange-50 to-amber-50 p-5 rounded-2xl border border-orange-100">
              <h3 className="font-bold text-lg text-orange-800 mb-2 flex items-center gap-2"><span>📝</span> Catatan Tambahan</h3>
              <p className="text-gray-700 bg-white/50 p-3 rounded-xl">{patient['Catatan Tambahan']}</p>
            </div>
          )}
        </div>
        <div className="p-6 border-t bg-gray-50 rounded-b-3xl">
          <button onClick={onClose} className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">Tutup</button>
        </div>
      </div>
    </div>
  )
}

function InfoItem({ label, value }) {
  return (<div className="bg-white/60 p-3 rounded-xl"><p className="text-xs text-gray-500 mb-1 font-medium uppercase tracking-wide">{label}</p><p className="font-semibold text-gray-800 text-sm">{value || '-'}</p></div>)
}
function InfoCard({ label, value }) {
  return (<div className="bg-white/80 p-3 rounded-xl border border-gray-100"><p className="text-xs text-gray-500 mb-1">{label}</p><p className="font-bold text-gray-800 text-sm">{value || '-'}</p></div>)
}
function StatusBadge({ status }) {
  const statusLower = (status || '').toLowerCase()
  const config = {
    'sembuh': { bg: 'bg-emerald-100', text: 'text-emerald-700', label: '✅ Sembuh', border: 'border-emerald-200' },
    'rujuk': { bg: 'bg-rose-100', text: 'text-rose-700', label: '🚑 Rujuk', border: 'border-rose-200' },
    'dalam perawatan': { bg: 'bg-amber-100', text: 'text-amber-700', label: '🏥 Dalam Perawatan', border: 'border-amber-200' }
  }
  const { bg, text, label, border } = Object.entries(config).find(([key]) => statusLower.includes(key))?.[1] || config['dalam perawatan']
  return <span className={`px-4 py-2 rounded-full text-xs font-bold ${bg} ${text} ${border} border`}>{status || label}</span>
}

// ==================== MAIN APP COMPONENT ====================
function App() {
  const [summary, setSummary] = useState(null)
  const [visits, setVisits] = useState([])
  const [patients, setPatients] = useState([])
  const [aiForecast, setAiForecast] = useState(null)
  const [aiPredictions, setAiPredictions] = useState([])
  const [loading, setLoading] = useState(true)
  const [aiLoading, setAiLoading] = useState(false)
  const [error, setError] = useState(null)
  const [lastUpdate, setLastUpdate] = useState(null)
  const [activeTab, setActiveTab] = useState('overview')
  const [selectedPatient, setSelectedPatient] = useState(null)
  const [timeRange, setTimeRange] = useState('all')
  const [topN, setTopN] = useState(8)
  const [showAllPatients, setShowAllPatients] = useState(false)

  const fetchData = useCallback(async () => {
    try {
      setLoading(true)
      const [summaryRes, visitsRes, patientsRes] = await Promise.all([
        axios.get('/api/summary'),
        axios.get('/api/daily-visits'),
        axios.get('/api/patients')
      ])
      setSummary(summaryRes.data)
      setVisits(visitsRes.data)
      setPatients(patientsRes.data.data || [])
      setLastUpdate(new Date().toLocaleString('id-ID'))
      setError(null)
    } catch (err) {
      setError('Gagal mengambil data. Pastikan backend berjalan di port 5000.')
      console.error('Fetch error:', err)
    } finally {
      setLoading(false)
    }
  }, [])

  const fetchAIData = useCallback(async () => {
    try {
      setAiLoading(true)
      const [forecastRes, predictionsRes] = await Promise.all([
        axios.get('/api/ai/forecast-visits?days=7'),
        axios.get('/api/ai/predict-diseases')
      ])
      if (forecastRes.data?.success) setAiForecast(forecastRes.data.data)
      if (predictionsRes.data?.success) setAiPredictions(predictionsRes.data.data)
    } catch (err) {
      console.warn('AI fetch error (non-critical):', err.message)
    } finally {
      setAiLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchData()
    fetchAIData()
    const interval = setInterval(() => { fetchData(); fetchAIData() }, 60000)
    return () => clearInterval(interval)
  }, [fetchData, fetchAIData])

  const filteredVisits = useMemo(() => {
    if (!visits.length) return []
    const now = new Date()
    const daysAgo = (days) => {
      const d = new Date()
      d.setDate(now.getDate() - days)
      return d
    }

    return visits.filter(item => {
      const parts = item.date.split('/')
      let itemDate
      if (parts.length === 3) {
        itemDate = new Date(`${parts[2]}-${parts[1]}-${parts[0]}`)
      } else {
        itemDate = new Date(item.date)
      }

      if (timeRange === '7') return itemDate >= daysAgo(7)
      if (timeRange === '14') return itemDate >= daysAgo(14)
      if (timeRange === '30') return itemDate >= daysAgo(30)
      return true
    })
  }, [visits, timeRange])

  const displayDiseaseData = useMemo(() => {
    if (!summary) return []
    const data = Object.entries(summary.penyakitDistribution || {})
      .map(([name, value]) => ({ name, value }))
      .filter(item => item.name !== 'Tidak Ada Diagnosa')
      .sort((a, b) => b.value - a.value)
    return data.slice(0, topN)
  }, [summary, topN])

  // ✅ PERBAIKAN 1: Filter "Tidak Diketahui" dari Distribusi Asrama
  const asramaData = useMemo(() => {
    if (!patients.length) return []
    const count = {}
    patients.forEach(p => { 
      const a = p['Asrama']?.trim()
      // ✅ Hanya masukkan asrama yang ada datanya (tidak kosong dan bukan "Tidak Diketahui")
      if (a && a !== '' && a.toLowerCase() !== 'tidak diketahui') {
        count[a] = (count[a] || 0) + 1 
      }
    })
    
    // Jika tidak ada asrama yang valid, kembalikan array kosong
    if (Object.keys(count).length === 0) return []
    
    const total = patients.length || 1
    return Object.entries(count).map(([name, value]) => ({
      name, value, percentage: ((value / total) * 100).toFixed(1)
    })).sort((a, b) => b.value - a.value)
  }, [patients])

  const recoveryRate = useMemo(() => {
    if (!summary?.totalPasien) return 0
    return ((summary.statusDistribution?.Sembuh || 0) / summary.totalPasien * 100).toFixed(1)
  }, [summary])

  const statusData = useMemo(() => {
    if (!summary) return []
    return Object.entries(summary.statusDistribution || {}).map(([name, value], i) => ({ name, value, fill: ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'][i % 4] }))
  }, [summary])

  // ✅ PERBAIKAN 2: Hitung jumlah pasien untuk HARI INI secara spesifik dengan format yang benar
  const todayCount = useMemo(() => {
    if (!visits.length) return 0
    
    // Format tanggal hari ini: DD/MM/YYYY (sesuai format dari backend)
    const today = new Date()
    const todayStr = `${today.getDate().toString().padStart(2, '0')}/${(today.getMonth() + 1).toString().padStart(2, '0')}/${today.getFullYear()}`
    
    const todayVisit = visits.find(v => v.date === todayStr)
    return todayVisit ? todayVisit.count : 0
  }, [visits])

  const developers = [
    { name: 'Tulus Sitorus', nim: '13S24008', role: 'S1 Teknik Elektro' },
    { name: 'Rahel Sinambela', nim: '13S24013', role: 'S1 Teknik Elektro' },
    { name: 'Josef A Benyamin', nim: '13S24020', role: 'S1 Teknik Elektro' }
  ]

  if (loading) {
    return (
      <div className="min-h-screen relative flex items-center justify-center" style={{
        backgroundImage: "url('/KlinikDel.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}>
        <div className="absolute inset-0 bg-white/90"></div>
        <div className="relative z-10 text-center">
          <div className="animate-spin rounded-full h-20 w-20 border-4 border-blue-200 border-t-blue-600 mx-auto"></div>
          <p className="mt-4 text-xl text-gray-700 font-semibold animate-pulse">Memuat dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div 
      className="min-h-screen relative"
      style={{
        backgroundImage: "url('/KlinikDel.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* ✅ Overlay putih transparan agar konten tetap terbaca */}
      <div className="absolute inset-0 bg-white/90 z-0"></div>
      
      <style>{`@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } } @keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } } .animate-fadeIn { animation: fadeIn 0.3s ease-out; } .animate-slideUp { animation: slideUp 0.4s ease-out; }`}</style>
      {selectedPatient && <PatientDetailModal patient={selectedPatient} onClose={() => setSelectedPatient(null)} />}

      {/* ✅ Semua konten dashboard diberi z-10 agar di atas overlay */}
      <div className="relative z-10">
        <header className="bg-white/80 backdrop-blur-lg shadow-lg border-b border-blue-100 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-3 rounded-2xl shadow-lg"><svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg></div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">🏥 Dashboard Klinik Del</h1>
                <div className="flex flex-wrap items-center gap-2 mt-1">
                  <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-700 border border-blue-200 shadow-sm animate-fadeIn">Khusus Mahasiswa Mahasiswi IT Del</span>
                  <span className="text-gray-300">•</span>
                  <p className="text-xs text-gray-500 flex items-center gap-1"><span>📅</span> Update: {lastUpdate || '-'}</p>
                </div>
              </div>
            </div>
            <button onClick={fetchData} className="w-12 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center text-xl font-semibold">🔄</button>
          </div>
        </header>

        {error && (<div className="max-w-7xl mx-auto px-6 mt-4"><div className="bg-gradient-to-r from-red-50 to-rose-50 border-l-4 border-red-500 text-red-700 px-6 py-4 rounded-xl shadow-lg"><p className="font-semibold flex items-center gap-2">⚠️ {error}</p></div></div>)}

        <main className="max-w-7xl mx-auto px-4 md:px-6 py-6">
          <div className="flex flex-wrap gap-2 mb-6 bg-white/60 backdrop-blur-lg p-2 rounded-2xl shadow-lg">
            {[{ id: 'overview', label: '📊 Overview' }, { id: 'ai', label: '🤖 AI Analytics' }, { id: 'patients', label: '👥 Patients' }, { id: 'develop', label: '💻 Develop' }].map(tab => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`flex-1 min-w-[100px] px-4 py-3 rounded-xl font-semibold transition-all text-sm ${activeTab === tab.id ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg transform scale-105' : 'text-gray-600 hover:bg-white/80 hover:shadow-md'}`}>{tab.label}</button>
            ))}
          </div>

          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <KpiCard title="Total Pasien" value={summary?.totalPasien || 0} icon="👥" color="from-blue-500 to-blue-600" />
                <KpiCard title="Kesembuhan" value={`${recoveryRate}%`} icon="✅" color="from-emerald-500 to-emerald-600" />
                <KpiCard title="Dalam Rawat" value={summary?.statusDistribution?.['Dalam Perawatan'] || 0} icon="🏥" color="from-amber-500 to-amber-600" />
                <KpiCard title="Hari Ini" value={todayCount} icon="📅" color="from-purple-500 to-purple-600" />
              </div>

              <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl p-6 border border-gray-100">
                <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2"><span className="w-1 h-8 bg-gradient-to-b from-blue-600 to-indigo-600 rounded-full"></span>📋 Ringkasan Data</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <SummaryBox title="Status Pasien" data={[{ label: 'Sembuh', value: summary?.statusDistribution?.Sembuh || 0, color: 'bg-emerald-500' }, { label: 'Dalam Perawatan', value: summary?.statusDistribution?.['Dalam Perawatan'] || 0, color: 'bg-amber-500' }, { label: 'Rujuk', value: summary?.statusDistribution?.Rujuk || 0, color: 'bg-rose-500' }]} />
                  <SummaryBox title="Top Diagnosa" data={displayDiseaseData.slice(0,3).map((d,i) => ({ label: d.name, value: d.value, color: `bg-${['blue','emerald','purple'][i]}-500` }))} />
                  <SummaryBox title="Statistik Kunjungan" data={[{ label: 'Rata-rata', value: filteredVisits.length ? Math.round(filteredVisits.reduce((a,b)=>a+b.count,0)/filteredVisits.length) : 0, color: 'bg-blue-500' }, { label: 'Maksimal', value: Math.max(...filteredVisits.map(v=>v.count),0), color: 'bg-purple-500' }, { label: `Total ${timeRange === 'all' ? '' : (timeRange + 'H')}`, value: filteredVisits.reduce((a,b)=>a+b.count,0), color: 'bg-emerald-500' }]} />
                </div>
              </div>

              <div className="flex flex-wrap gap-4 bg-white p-4 rounded-2xl shadow-sm border border-blue-100 items-center">
                <div className="flex items-center gap-2"><span className="text-sm font-semibold text-gray-700">⏳ Rentang Waktu:</span><select value={timeRange} onChange={(e) => setTimeRange(e.target.value)} className="bg-blue-50 border border-blue-200 text-blue-800 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2"><option value="7">7 Hari Terakhir</option><option value="14">14 Hari Terakhir</option><option value="30">1 Bulan Terakhir</option><option value="all">Semua Data</option></select></div>
                <div className="flex items-center gap-2"><span className="text-sm font-semibold text-gray-700">🔝 Top Diagnosa:</span><select value={topN} onChange={(e) => setTopN(Number(e.target.value))} className="bg-purple-50 border border-purple-200 text-purple-800 text-sm rounded-lg focus:ring-purple-500 focus:border-purple-500 block p-2"><option value="3">Top 3</option><option value="5">Top 5</option><option value="8">Top 8</option><option value="10">Top 10</option></select></div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ChartCard title={`📈 Tren Kunjungan (${timeRange === 'all' ? 'Semua' : timeRange + ' Hari'})`} height={320}>
                  <ResponsiveContainer width="100%" height="85%">
                    <AreaChart data={filteredVisits}>
                      <defs><linearGradient id="colorVisit" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1e40af" stopOpacity={1}/><stop offset="30%" stopColor="#3b82f6" stopOpacity={0.8}/><stop offset="70%" stopColor="#93c5fd" stopOpacity={0.4}/><stop offset="100%" stopColor="#dbeafe" stopOpacity={0.1}/></linearGradient></defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" /><XAxis dataKey="date" angle={-45} textAnchor="end" height={60} tick={{fontSize:10}} /><YAxis tick={{fontSize:11}} /><Tooltip contentStyle={{fontSize:'12px',borderRadius:'12px'}} /><Area type="monotone" dataKey="count" stroke="#1e40af" strokeWidth={3} fill="url(#colorVisit)" />
                    </AreaChart>
                  </ResponsiveContainer>
                  <div className="mt-2 text-xs text-gray-500 flex items-center gap-2 justify-center"><div className="w-4 h-4 rounded-full bg-gradient-to-b from-[#1e40af] to-[#dbeafe]"></div><span>Semakin tinggi kurva = Warna semakin gelap (Kunjungan Puncak)</span></div>
                </ChartCard>

                <ChartCard title={`🦠 Top ${topN} Diagnosa`} height={320}>
                  <ResponsiveContainer width="100%" height="85%">
                    <PieChart><Pie data={displayDiseaseData} cx="50%" cy="50%" labelLine={true} label={renderCustomizedLabel} outerRadius={80} dataKey="value" nameKey="name">{displayDiseaseData.map((entry, index) => (<Cell key={`cell-${index}`} fill={getDiseaseColor(entry.name)} />))}</Pie><Tooltip contentStyle={{fontSize:'12px', borderRadius:'12px'}} /></PieChart>
                  </ResponsiveContainer>
                </ChartCard>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ChartCard title="🏠 Distribusi Asrama" height={320}>
                  <ResponsiveContainer width="100%" height="85%">
                    {asramaData.length > 0 ? (
                      <PieChart><Pie data={asramaData} cx="50%" cy="50%" labelLine={true} label={renderAsramaLabel} outerRadius={80} dataKey="value">{asramaData.map((entry, index) => (<Cell key={`cell-${index}`} fill={ASRAMA_COLORS[index % ASRAMA_COLORS.length]} />))}</Pie><Tooltip contentStyle={{fontSize:'12px', borderRadius:'12px'}} /></PieChart>
                    ) : (
                      <div className="flex items-center justify-center h-full text-gray-500">
                        <p>Tidak ada data asrama yang valid</p>
                      </div>
                    )}
                  </ResponsiveContainer>
                </ChartCard>

                <ChartCard title="📊 Status Pasien" height={320}>
                  <ResponsiveContainer width="100%" height="85%">
                    <BarChart data={statusData}><CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" /><XAxis dataKey="name" tick={{fontSize:11}} /><YAxis tick={{fontSize:11}} /><Tooltip contentStyle={{fontSize:'12px', borderRadius:'12px'}} /><Bar dataKey="value" radius={[8,8,0,0]}>{statusData.map((entry, index) => (<Cell key={`cell-${index}`} fill={entry.fill} />))}</Bar></BarChart>
                  </ResponsiveContainer>
                  <div className="flex gap-4 justify-center mt-2 text-xs text-gray-500"><span className="flex items-center gap-1"><div className="w-3 h-3 bg-blue-500 rounded-sm"></div> Sembuh</span><span className="flex items-center gap-1"><div className="w-3 h-3 bg-green-500 rounded-sm"></div> Dalam Perawatan</span><span className="flex items-center gap-1"><div className="w-3 h-3 bg-amber-500 rounded-sm"></div> Rujuk</span></div>
                </ChartCard>
              </div>
            </div>
          )}

          {activeTab === 'ai' && (
            <div className="space-y-6">
              <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl p-6 border border-gray-100">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2"><span className="text-2xl">🤖</span> AI Forecasting Kunjungan</h2>
                  <button onClick={fetchAIData} disabled={aiLoading} className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50 text-sm font-semibold shadow-lg transition transform hover:scale-105">{aiLoading ? '⏳ Loading...' : '🔄 Refresh AI'}</button>
                </div>
                {aiForecast ? (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                      <StatMini label="Avg Harian" value={aiForecast.metrics?.averageDaily || 0} color="from-blue-500 to-blue-600" />
                      <StatMini label="Trend" value={aiForecast.metrics?.trend === 'increasing' ? '📈 Naik' : aiForecast.metrics?.trend === 'decreasing' ? '📉 Turun' : '➡️ Stabil'} color="from-purple-500 to-purple-600" />
                      <StatMini label="Confidence" value={`${aiForecast.metrics?.confidence || 0}%`} color="from-emerald-500 to-emerald-600" />
                    </div>

                    <div className="h-72">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={aiForecast.dates.map((date, i) => ({
                          date,
                          predicted: aiForecast.predictions?.[i] || 0,
                          lower: aiForecast.confidenceInterval?.[i]?.lower || 0,
                          upper: aiForecast.confidenceInterval?.[i]?.upper || 0
                        }))}>
                          <defs>
                            <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4}/>
                              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                          <XAxis dataKey="date" angle={-45} textAnchor="end" height={80} tick={{fontSize:11}} />
                          <YAxis tick={{fontSize:11}} />
                          <Tooltip contentStyle={{fontSize:'12px', borderRadius:'12px'}} />
                          <Legend verticalAlign="top" height={40} />
                          <Area type="monotone" dataKey="lower" stroke="#10b981" strokeDasharray="5 5" fill="none" name="Batas Bawah (Lower)" strokeWidth={2} />
                          <Area type="monotone" dataKey="upper" stroke="#ef4444" strokeDasharray="5 5" fill="none" name="Batas Atas (Upper)" strokeWidth={2} />
                          <Area type="monotone" dataKey="predicted" stroke="#3b82f6" fill="url(#colorPredicted)" name="Prediksi AI" strokeWidth={3} />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>

                    <div className="mt-6 bg-blue-50 p-5 rounded-xl border border-blue-100">
                      <p className="text-sm text-blue-800 font-bold mb-3">📖 Keterangan Grafik:</p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-blue-700">
                        <div className="flex items-start gap-2"><span className="w-6 h-1 bg-blue-500 rounded mt-1.5 shrink-0"></span><p><strong className="text-blue-900">Garis Biru Solid:</strong> Prediksi utama jumlah kunjungan pasien yang dihasilkan oleh algoritma AI.</p></div>
                        <div className="flex items-start gap-2"><span className="w-6 h-0.5 border-t-2 border-dashed border-green-500 mt-1.5 shrink-0"></span><p><strong className="text-green-700">Garis Hijau Putus-putus:</strong> Batas bawah estimasi (skenario pesimis/minimum).</p></div>
                        <div className="flex items-start gap-2"><span className="w-6 h-0.5 border-t-2 border-dashed border-red-500 mt-1.5 shrink-0"></span><p><strong className="text-red-700">Garis Merah Putus-putus:</strong> Batas atas estimasi (skenario optimis/maksimum).</p></div>
                        <div className="flex items-start gap-2"><span className="w-6 h-4 bg-blue-200/50 rounded mt-0.5 shrink-0"></span><p><strong className="text-blue-900">Area Arsir:</strong> Rentang kepercayaan (Confidence Interval). Semakin lebar, semakin tinggi ketidakpastian data historis.</p></div>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-12 text-gray-500 bg-gray-50 rounded-2xl"><p className="text-4xl mb-2">🔄</p><p className="font-semibold">Memuat data AI...</p></div>
                )}
              </div>

              <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl p-6 border border-gray-100">
                <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2"><span className="text-2xl">🦠</span> Prediksi Diagnosa (Early Warning)</h2>
                {aiPredictions?.length > 0 ? (
                  <div className="space-y-3">
                    {aiPredictions.map((item,i)=>(
                      <div key={i} className={`p-5 rounded-2xl border-l-4 transition hover:shadow-lg ${item.riskLevel==='high'?'bg-gradient-to-r from-red-50 to-rose-50 border-red-500':item.riskLevel==='medium'?'bg-gradient-to-r from-yellow-50 to-amber-50 border-yellow-500':'bg-gradient-to-r from-green-50 to-emerald-50 border-green-500'}`}>
                        <div className="flex justify-between items-start">
                          <div className="flex-1"><h4 className="font-bold text-lg text-gray-800">{item.disease}</h4><p className="text-sm text-gray-600 mt-2">{item.recommendation}</p></div>
                          <div className="text-right ml-4">
                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${item.riskLevel==='high'?'bg-red-200 text-red-800':item.riskLevel==='medium'?'bg-yellow-200 text-yellow-800':'bg-green-200 text-green-800'}`}>{item.riskLevel?.toUpperCase()}</span>
                            <p className="text-xs mt-2 text-gray-600">{item.recentCases} kasus (7 hari)</p>
                            <p className={`text-xs font-bold mt-1 ${item.growthRate>0?'text-red-600':'text-green-600'}`}>{item.growthRate>0?'↑':'↓'} {Math.abs(item.growthRate)}%</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (<p className="text-gray-500 text-center py-8 bg-gray-50 rounded-2xl">Tidak ada prediksi diagnosa yang perlu diwaspadai</p>)}
              </div>
            </div>
          )}

          {/* ✅ PERBAIKAN: Patients Tab dengan logika slicing yang benar */}
          {activeTab === 'patients' && (
            <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl p-6 border border-gray-100">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                  <span className="text-2xl">👥</span> 
                  {showAllPatients ? 'Semua Pasien' : '10 Pasien Terakhir'}
                </h2>
                <button 
                  onClick={() => setShowAllPatients(!showAllPatients)}
                  className="px-6 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl hover:from-purple-700 hover:to-indigo-700 transition shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 text-sm font-semibold"
                >
                  {showAllPatients ? '🔼 Tampilkan 10 Terakhir' : '📋 Lihat Semua Data'}
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full text-sm">
                  <thead>
                    <tr className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
                      <th className="px-4 py-4 text-left rounded-tl-xl font-semibold">No</th>
                      <th className="px-4 py-4 text-left font-semibold">Tanggal</th>
                      <th className="px-4 py-4 text-left font-semibold">Nama</th>
                      <th className="px-4 py-4 text-left hidden md:table-cell font-semibold">Prodi</th>
                      <th className="px-4 py-4 text-left font-semibold">Diagnosa</th>
                      <th className="px-4 py-4 text-left font-semibold">Status</th>
                      <th className="px-4 py-4 text-left rounded-tr-xl font-semibold">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {patients.length === 0 ? (
                      <tr>
                        <td colSpan="7" className="text-center py-12 text-gray-500">
                          <p className="text-4xl mb-2">📭</p>
                          <p className="font-semibold">Belum ada data</p>
                        </td>
                      </tr>
                    ) : (
                      // ✅ PERBAIKAN: 
                      // - Backend mengirim data urut: pasien pertama → pasien terakhir (ascending)
                      // - Default (10 Pasien Terakhir): Ambil 10 dari belakang, lalu reverse agar yang terbaru muncul di atas
                      // - Show All: Tampilkan semua data urut dari pertama ke terakhir
                      (showAllPatients ? patients : patients.slice(-10).reverse()).map((p, i) => {
                        const nama = p['Nama Lengkap'] || 'Anonim'
                        const prodi = p['Program Studi'] || '-'
                        const diagnosa = p['Diagnosa'] || '-'
                        const statusRaw = p['Status Pasien'] || 'Dalam Perawatan'
                        const tanggal = (p['Waktu Kunjungan'] || p['Timestamp'] || '-').split(' ')[0]
                        
                        // ✅ Hitung nomor urut yang benar sesuai posisi di data lengkap
                        const actualIndex = showAllPatients ? i : (patients.length - 10 + i)
                        
                        return (
                          <tr key={i} className={`border-b border-gray-100 hover:bg-blue-50 transition ${i%2===0?'bg-white':'bg-gray-50'}`}>
                            <td className="px-4 py-4 font-medium text-gray-500">{actualIndex + 1}</td>
                            <td className="px-4 py-4 text-gray-700">{tanggal}</td>
                            <td className="px-4 py-4 font-semibold text-gray-800">{nama}</td>
                            <td className="px-4 py-4 text-gray-700 hidden md:table-cell">{prodi}</td>
                            <td className="px-4 py-4 text-gray-700">{diagnosa}</td>
                            <td className="px-4 py-4"><StatusBadge status={statusRaw}/></td>
                            <td className="px-4 py-4">
                              <button 
                                onClick={()=>setSelectedPatient(p)} 
                                className="px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-xl text-xs font-semibold transition shadow-md hover:shadow-lg transform hover:scale-105"
                              >
                                👁️ Detail
                              </button>
                            </td>
                          </tr>
                        )
                      })
                    )}
                  </tbody>
                </table>
              </div>
              {showAllPatients && (
                <div className="mt-4 text-center text-sm text-gray-600">
                  Menampilkan {patients.length} dari {patients.length} pasien (Urut: Pertama → Terakhir)
                </div>
              )}
            </div>
          )}

          {activeTab === 'develop' && (
            <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl p-8 border border-gray-100">
              <div className="text-center mb-8"><h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-2">💻 Tim Developer</h2><p className="text-gray-600 font-medium">Kelompok 7</p></div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {developers.map((dev, index) => (
                  <div key={index} className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-2xl border-2 border-blue-200 hover:border-blue-400 transition-all transform hover:scale-105 hover:shadow-xl">
                    <div className="text-center"><div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-3xl font-bold shadow-lg">{dev.name.charAt(0)}</div><h3 className="text-xl font-bold text-gray-800 mb-2">{dev.name}</h3><p className="text-blue-600 font-semibold mb-3">{dev.nim}</p><div className="bg-white/60 px-4 py-2 rounded-full inline-block"><p className="text-sm text-gray-700 font-medium">{dev.role}</p></div></div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>

        <footer className="bg-white/80 backdrop-blur-lg border-t border-blue-100 mt-12"><div className="max-w-7xl mx-auto px-6 py-6 text-center text-gray-600 text-sm"><p className="font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Dashboard Klinik Del © {new Date().getFullYear()}</p><p className="text-xs mt-2 text-gray-500">Built with React + Recharts | Teknik Visualisasi Data</p></div></footer>
      </div>
    </div>
  )
}

// ==================== REUSABLE COMPONENTS ====================
function KpiCard({ title, value, icon, color }) { return (<div className={`bg-gradient-to-br ${color} p-0.5 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1`}><div className="bg-white rounded-2xl p-5 h-full"><div className="flex justify-between items-start"><div><p className="text-xs text-gray-500 font-medium uppercase tracking-wide">{title}</p><p className="text-3xl font-bold mt-2 bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">{value}</p></div><div className="text-3xl">{icon}</div></div></div></div>) }
function ChartCard({ title, children, height = 300 }) { return (<div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl p-6 border border-gray-100 hover:shadow-2xl transition-shadow" style={{height:`${height}px`}}><h3 className="text-lg font-bold text-gray-800 mb-4">{title}</h3>{children}</div>) }
function SummaryBox({ title, data }) { return (<div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-5 border border-blue-100 hover:shadow-lg transition-shadow"><h4 className="font-bold text-gray-800 mb-4 text-sm">{title}</h4><div className="space-y-3">{data.map((item,i)=>(<div key={i} className="flex items-center justify-between text-sm"><div className="flex items-center"><div className={`w-3 h-3 rounded-full ${item.color} mr-3 shadow-sm`}></div><span className="text-gray-700 font-medium">{item.label}</span></div><span className="font-bold text-gray-900 bg-white px-3 py-1 rounded-full shadow-sm">{item.value}</span></div>))}</div></div>) }
function StatMini({ label, value, color }) { return (<div className={`bg-gradient-to-br ${color} p-4 rounded-2xl shadow-lg text-center text-white transform hover:scale-105 transition-transform`}><p className="text-xs opacity-90 mb-1">{label}</p><p className="text-2xl font-bold">{value}</p></div>) }

export default App