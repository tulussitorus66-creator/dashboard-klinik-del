import { useState, useEffect } from 'react';
import axios from 'axios';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

export default function AIPredictions() {
  const [forecast, setForecast] = useState(null);
  const [diseasePredictions, setDiseasePredictions] = useState([]);
  const [medicationRecs, setMedicationRecs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('forecast');

  useEffect(() => {
    fetchAIData();
  }, []);

  const fetchAIData = async () => {
    try {
      setLoading(true);
      const [forecastRes, diseaseRes, medicationRes] = await Promise.all([
        axios.get('/api/ai/forecast-visits?days=7'),
        axios.get('/api/ai/predict-diseases'),
        axios.get('/api/ai/recommend-medication')
      ]);

      setForecast(forecastRes.data.data);
      setDiseasePredictions(diseaseRes.data.data);
      setMedicationRecs(medicationRes.data.data);
    } catch (error) {
      console.error('Error fetching AI data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-blue-600"></div>
      </div>
    );
  }

  // Prepare chart data
  const chartData = forecast?.dates.map((date, i) => ({
    date,
    predicted: forecast.predictions[i],
    lower: forecast.confidenceInterval[i]?.lower,
    upper: forecast.confidenceInterval[i]?.upper
  })) || [];

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">🤖 AI Predictions & Insights</h2>
        <button 
          onClick={fetchAIData}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          🔄 Refresh
        </button>
      </div>

      {/* Tabs */}
      <div className="flex space-x-2 mb-6 border-b">
        {['forecast', 'diseases', 'medication'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 font-semibold ${
              activeTab === tab 
                ? 'border-b-2 border-blue-600 text-blue-600' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab === 'forecast' && '📈 Forecasting'}
            {tab === 'diseases' && '🦠 Prediksi Penyakit'}
            {tab === 'medication' && '💊 Stok Obat'}
          </button>
        ))}
      </div>

      {/* Forecast Tab */}
      {activeTab === 'forecast' && forecast && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <StatCard 
              title="Rata-rata Harian" 
              value={forecast.metrics.averageDaily} 
              icon="📊"
            />
            <StatCard 
              title="Trend" 
              value={forecast.metrics.trend === 'increasing' ? '📈 Naik' : forecast.metrics.trend === 'decreasing' ? '📉 Turun' : '➡️ Stabil'} 
              icon="📈"
            />
            <StatCard 
              title="Confidence" 
              value={`${forecast.metrics.confidence}%`} 
              icon="🎯"
            />
          </div>

          <div className="h-80">
            <h3 className="text-lg font-semibold mb-4">Prediksi Kunjungan 7 Hari ke Depan</h3>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" angle={-45} textAnchor="end" height={80} />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="predicted" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} />
                <Area type="monotone" dataKey="upper" stroke="#10b981" fill="#10b981" fillOpacity={0.1} strokeDasharray="5 5" />
                <Area type="monotone" dataKey="lower" stroke="#ef4444" fill="#ef4444" fillOpacity={0.1} strokeDasharray="5 5" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-semibold text-blue-800 mb-2">💡 Insight:</h4>
            <p className="text-blue-700">
              {forecast.metrics.trend === 'increasing' 
                ? '⚠️ Kunjungan pasien diprediksi meningkat. Siapkan tenaga medis dan fasilitas tambahan.'
                : forecast.metrics.trend === 'decreasing'
                ? '✅ Kunjungan pasien diprediksi menurun. Pertahankan kualitas pelayanan.'
                : '➡️ Kunjungan pasien diprediksi stabil. Pertahankan kinerja saat ini.'}
            </p>
          </div>
        </div>
      )}

      {/* Disease Predictions Tab */}
      {activeTab === 'diseases' && (
        <div className="space-y-4">
          {diseasePredictions.length === 0 ? (
            <p className="text-gray-500 text-center py-8">Tidak ada prediksi penyakit yang perlu diwaspadai</p>
          ) : (
            diseasePredictions.map((item, index) => (
              <div 
                key={index}
                className={`p-4 rounded-lg border-l-4 ${
                  item.riskLevel === 'high' ? 'bg-red-50 border-red-500' :
                  item.riskLevel === 'medium' ? 'bg-yellow-50 border-yellow-500' :
                  'bg-green-50 border-green-500'
                }`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-bold text-lg">{item.disease}</h4>
                    <p className="text-sm text-gray-600 mt-1">{item.recommendation}</p>
                  </div>
                  <div className="text-right">
                    <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                      item.riskLevel === 'high' ? 'bg-red-200 text-red-800' :
                      item.riskLevel === 'medium' ? 'bg-yellow-200 text-yellow-800' :
                      'bg-green-200 text-green-800'
                    }`}>
                      {item.riskLevel === 'high' ? '⚠️ HIGH' : item.riskLevel === 'medium' ? '⚡ MEDIUM' : '✅ LOW'}
                    </span>
                    <p className="text-sm mt-2">
                      <span className="font-bold">{item.recentCases}</span> kasus (7 hari)
                    </p>
                    <p className={`text-sm font-bold ${item.growthRate > 0 ? 'text-red-600' : 'text-green-600'}`}>
                      {item.growthRate > 0 ? '↑' : '↓'} {Math.abs(item.growthRate)}%
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Medication Recommendations Tab */}
      {activeTab === 'medication' && (
        <div className="space-y-4">
          {medicationRecs.length === 0 ? (
            <p className="text-gray-500 text-center py-8">Tidak ada rekomendasi obat</p>
          ) : (
            medicationRecs.map((item, index) => (
              <div key={index} className="p-4 bg-gray-50 rounded-lg">
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="font-bold">{item.medication}</h4>
                    <p className="text-sm text-gray-600">
                      Stok saat ini: {item.currentStock} | Dibutuhkan: {item.forecastedNeed}
                    </p>
                  </div>
                  <div className="text-right">
                    {item.toOrder > 0 ? (
                      <>
                        <p className="text-lg font-bold text-blue-600">Order: {item.toOrder}</p>
                        <span className={`px-2 py-1 rounded text-xs ${
                          item.priority === 'high' ? 'bg-red-200 text-red-800' :
                          item.priority === 'medium' ? 'bg-yellow-200 text-yellow-800' :
                          'bg-green-200 text-green-800'
                        }`}>
                          {item.priority === 'high' ? '🔥 HIGH' : item.priority === 'medium' ? '⚡ MEDIUM' : '✅ LOW'}
                        </span>
                      </>
                    ) : (
                      <p className="text-green-600 font-bold">✅ Stok Cukup</p>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

// Helper Component
function StatCard({ title, value, icon }) {
  return (
    <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-4 rounded-lg">
      <div className="text-2xl mb-2">{icon}</div>
      <p className="text-sm text-gray-600">{title}</p>
      <p className="text-2xl font-bold text-gray-800">{value}</p>
    </div>
  );
}