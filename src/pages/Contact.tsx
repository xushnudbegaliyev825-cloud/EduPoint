import { useState } from 'react'

export default function Contact() {
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)

  // O'ZGARTIRING: Bu yerga o'z ma'lumotlaringizni qo'ying!
  const BOT_TOKEN = "7608396370:AAFr8F6ce5_M20i14Kjtx_0fHarIITueR0c"  // ← O'z tokeningiz
  const CHAT_ID = "8164490086"                            // ← O'z chat ID'ingiz

  const sendToTelegram = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setSent(false)

    const form = e.currentTarget
    const formData = new FormData(form)
    
    const name = formData.get('name') as string
    const phone = formData.get('phone') as string
    const message = formData.get('message') as string || "Xabar yo'q"

    const text = `
Yangi murojaat EduPoint saytidan!

Ismi: ${name}
Telefon: ${phone}
Xabar: ${message}
Vaqt: ${new Date().toLocaleString('uz-UZ')}
    `.trim()

    const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`

    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text: text,
          parse_mode: 'HTML'
        })
      })

      if (res.ok) {
        setSent(true)
        form.reset()
      } else {
        alert("Xatolik yuz berdi. Iltimos, qayta urining.")
      }
    } catch (err) {
      alert("Internet aloqasi yo'q yoki xatolik bor.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-20">
      <h1 className="text-5xl font-bold text-center mb-12">Bog‘lanish</h1>
      
      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-3xl font-bold mb-6">Biz bilan aloqaga chiqing</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
            Savollaringiz bo‘lsa — bemalol yozing yoki qo‘ng‘iroq qiling!
          </p>
          <div className="space-y-5 text-lg">
            <p>Telefon: <strong className="text-indigo-600 dark:text-indigo-400">+998 99 123 45 67</strong></p>
            <p>Email: <strong className="text-indigo-600 dark:text-indigo-400">info@edupoint.uz</strong></p>
            <p>Manzil: <strong>Toshkent sh., Chilanzar tumani</strong></p>
          </div>
        </div>

        <form onSubmit={sendToTelegram} className="space-y-6">
          <input 
            type="text" 
            name="name"
            placeholder="Ismingiz" 
            required 
            className="w-full p-4 rounded-lg border border-gray-300 dark:border-gray-700 dark:bg-gray-800 focus:outline-none focus:border-indigo-600 transition" 
          />
          <input 
            type="tel" 
            name="phone"
            placeholder="Telefon raqamingiz" 
            required 
            className="w-full p-4 rounded-lg border border-gray-300 dark:border-gray-700 dark:bg-gray-800 focus:outline-none focus:border-indigo-600 transition" 
          />
          <textarea 
            name="message"
            placeholder="Xabaringiz... (ixtiyoriy)" 
            rows={6} 
            className="w-full p-4 rounded-lg border border-gray-300 dark:border-gray-700 dark:bg-gray-800 focus:outline-none focus:border-indigo-600 transition resize-none"
          ></textarea>

          <button 
            type="submit" 
            disabled={loading}
            className={`w-full py-4 rounded-lg text-xl font-bold transition ${
              loading 
                ? 'bg-gray-500 text-white cursor-not-allowed' 
                : 'bg-indigo-600 text-white hover:bg-indigo-700'
            }`}
          >
            {loading ? 'Yuborilmoqda...' : sent ? 'Yuborildi!' : 'Xabar yuborish'}
          </button>

          {sent && (
            <p className="text-green-600 dark:text-green-400 text-center font-medium">
              Xabar muvaffaqiyatli yuborildi! Tez orada siz bilan bog‘lanamiz
            </p>
          )}
        </form>
      </div>
    </div>
  )
}