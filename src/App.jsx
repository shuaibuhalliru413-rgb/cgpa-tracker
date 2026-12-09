import { useState } from 'react'

export default function App() {
  const [courses, setCourses] = useState([])
  const [code, setCode] = useState('')
  const [unit, setUnit] = useState(3)
  const [grade, setGrade] = useState('A')
  const [name, setName] = useState('')
  const [matric, setMatric] = useState('')

  const points = { A: 5, B: 4, C: 3, D: 2, E: 1, F: 0 }

  const addCourse = () => {
    if (!code) return
    setCourses([...courses, { code, unit: Number(unit), grade }])
    setCode('')
  }

  const removeCourse = (i) => {
    setCourses(courses.filter((_, idx) => idx !== i))
  }

  const totalUnits = courses.reduce((s, c) => s + c.unit, 0)
  const totalPoints = courses.reduce((s, c) => s + c.unit * points[c.grade], 0)
  const cgpa = totalUnits ? totalPoints / totalUnits : 0
  const cgpaText = cgpa.toFixed(2)

  // Advice Logic
  const getAdvice = () => {
    if (totalUnits === 0) return { title: "Add your courses to see your advice", text: "Enter your course code, credit unit and grade above, then click Add.", color: "#64748b" }
    if (cgpa >= 4.5) return { title: "🎉 First Class - Excellent!", text: "You are on First Class. Keep it up! Don't drop below A/B. Attend all classes, solve past questions, and help others - teaching makes you remember more.", color: "#16a34a" }
    if (cgpa >= 3.5) return { title: "✅ Second Class Upper (2:1) - Very Good!", text: "You are close to First Class! To reach First Class (4.50), you need to score mostly A's in your remaining courses. Target: Get A in at least 70% of your next courses and avoid C/D. Focus on your weak courses.", color: "#2563eb" }
    if (cgpa >= 2.5) return { title: "📘 Second Class Lower (2:2) - You Can Do Better", text: "To reach Second Class Upper (3.50): You need to score B and above in your next semester. Plan: 1) Study 2 hours daily, 2) Join a study group, 3) Meet your lecturers for topics you failed, 4) Practice past questions weekly. You can still reach 2:1 if you improve now.", color: "#d97706" }
    if (cgpa >= 1.5) return { title: "⚠️ Third Class - Don't Give Up", text: "To reach Second Class (3.50): You need a strong comeback. You must score A/B in almost all your remaining courses. Action plan: 1) Drop distractions, 2) Create a timetable, 3) Read every day, 4) Rewrite your notes, 5) Ask seniors for help. It is possible if you start today.", color: "#dc2626" }
    return { title: "🚨 Pass - Time To Act Now", text: "You need urgent action. Talk to your Course Adviser today. Focus on retaking failed courses, attend all lectures, and study with a serious friend. Small improvement every day will change your CGPA.", color: "#dc2626" }
  }

  const advice = getAdvice()
  const progress = (cgpa / 5) * 100

  return (
    <div style={{ minHeight: '100vh', background: '#f1f5f9', fontFamily: 'sans-serif', padding: 20 }}>
      <div style={{ maxWidth: 700, margin: '0 auto', background: '#fff', borderRadius: 16, padding: 24, boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 style={{ margin: 0, color: '#0f172a' }}>🎓 CGPA Tracker</h1>
            <p style={{ color: '#64748b' }}>University of Jos • Track, Improve & Graduate Strong</p>
          </div>
          <button onClick={() => window.print()} style={{ background: '#0f172a', color: '#fff', border: 'none', padding: '10px 16px', borderRadius: 8, cursor: 'pointer' }}>🖨️ Print / PDF</button>
        </div>

        <div style={{ display: 'flex', gap: 10, margin: '16px 0' }}>
          <input placeholder="Your Name" value={name} onChange={e => setName(e.target.value)} style={inputStyle} />
          <input placeholder="Matric No" value={matric} onChange={e => setMatric(e.target.value)} style={inputStyle} />
        </div>
        {name && <p><b>Student:</b> {name} {matric && `| Matric: ${matric}`}</p>}

        <div style={{ background: '#0f172a', color: '#fff', borderRadius: 12, padding: 20, textAlign: 'center' }}>
          <div style={{ fontSize: 48, fontWeight: 'bold' }}>{cgpaText} <span style={{ fontSize: 18 }}>/ 5.0</span></div>
          <p>{advice.title}</p>
          <div style={{ background: '#334155', height: 12, borderRadius: 20, overflow: 'hidden' }}>
            <div style={{ width: `${progress}%`, background: cgpa >= 4.5 ? '#22c55e' : cgpa >= 3.5 ? '#3b82f6' : cgpa >= 2.5 ? '#f59e0b' : '#ef4444', height: '100%' }}></div>
          </div>
          <p style={{ fontSize: 13 }}>Total Units: {totalUnits} • Courses: {courses.length} • Total Points: {totalPoints}</p>
        </div>

        <div style={{ background: '#f8fafc', borderLeft: `4px solid ${advice.color}`, padding: 16, borderRadius: 8, marginTop: 16 }}>
          <h3 style={{ margin: '0 0 8px', color: advice.color }}>💡 Your Personal Advice</h3>
          <p style={{ margin: 0, lineHeight: 1.6 }}>{advice.text}</p>
          {cgpa < 4.5 && totalUnits > 0 && (
            <p style={{ marginTop: 10 }}><b>Target:</b> To reach First Class (4.50), you need {(4.5 * totalUnits - totalPoints).toFixed(1)} more quality points. To reach 2:1 (3.50), you need {(3.5 * totalUnits - totalPoints).toFixed(1)} more points. Every A = 5 points per unit!</p>
          )}
        </div>

        <h3>Add Course</h3>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <input placeholder="e.g CSC 201" value={code} onChange={e => setCode(e.target.value)} style={inputStyle} />
          <select value={unit} onChange={e => setUnit(e.target.value)} style={inputStyle}>
            <option value={1}>1 Unit</option><option value={2}>2 Units</option><option value={3}>3 Units</option><option value={4}>4 Units</option><option value={5}>5 Units</option><option value={6}>6 Units</option>
          </select>
          <select value={grade} onChange={e => setGrade(e.target.value)} style={inputStyle}>
            <option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option>
          </select>
          <button onClick={addCourse} style={{ background: '#2563eb', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: 8, cursor: 'pointer', fontWeight: 'bold' }}>+ Add</button>
        </div>

        <h3>Your Courses</h3>
        {courses.length === 0 ? <p style={{ color: '#94a3b8' }}>No courses yet. Add your first course above.</p> : (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead><tr style={{ background: '#f1f5f9' }}><th style={th}>Code</th><th style={th}>Unit</th><th style={th}>Grade</th><th style={th}>Points</th><th style={th}></th></tr></thead>
            <tbody>
              {courses.map((c, i) => (
                <tr key={i} style={{ borderBottom: '1px solid #e2e8f0' }}>
                  <td style={td}>{c.code}</td><td style={td}>{c.unit}</td><td style={td}>{c.grade}</td><td style={td}>{c.unit * points[c.grade]}</td>
                  <td style={td}><button onClick={() => removeCourse(i)} style={{ color: 'red', background: 'none', border: 'none', cursor: 'pointer' }}>✕</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <p style={{ fontSize: 12, color: '#94a3b8', marginTop: 20, textAlign: 'center' }}>CGPA Tracker • Built by Shuaibu Halliru • Share this with your classmates</p>
      </div>
    </div>
  )
}

const inputStyle = { padding: 10, borderRadius: 8, border: '1px solid #cbd5e1', flex: 1, minWidth: 120 }
const th = { padding: 10, textAlign: 'left', fontSize: 13 }
const td = { padding: 10, fontSize: 14 }