export default function Home() {
  return (
    <div className="pt-10">
      {/* Hero */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-32">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Kelajak EduPoint bilan boshlanadi
          </h1>
          <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto">
            IT, dizayn, tillar va 20+ yo‘nalish bo‘yicha eng yaxshi kurslar
          </p>
          <button className="bg-white text-indigo-600 px-10 py-4 rounded-full text-xl font-bold hover:bg-gray-100 transition">
            Bepul darsga yozilish
          </button>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 ">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16">Nega EduPoint?</h2>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              { title: "Tajribali mentorlar", desc: "10+ yil tajribaga ega o‘qituvchilar" },
              { title: "100% amaliyot", desc: "Real loyihalar bilan ishlaymiz" },
              { title: "Ishga joylashish", desc: "Bitiruvchilarning 92% ishladi" }
            ].map((item, i) => (
              <div key={i} className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-xl hover:shadow-2xl transition text-center">
                <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900 rounded-full mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}