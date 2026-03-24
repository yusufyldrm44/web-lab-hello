import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Button from './components/Button'
import Input from './components/Input'
import Card from './components/Card'
import Alert from './components/Alert'

export default function App() {
    const [dark, setDark] = useState(false)
    const [formData, setFormData] = useState({ name: '', email: '', message: '' })
    const [formErrors, setFormErrors] = useState({})
    const [submitted, setSubmitted] = useState(false)

    useEffect(() => {
        document.documentElement.classList.toggle('dark', dark)
    }, [dark])

    const handleChange = (e) => {
        const { id, value } = e.target
        setFormData((prev) => ({ ...prev, [id]: value }))
        setFormErrors((prev) => ({ ...prev, [id]: '' }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        const errors = {}
        if (!formData.name.trim()) errors.name = 'İsim alanı zorunludur.'
        if (!formData.email.trim()) errors.email = 'E-posta alanı zorunludur.'
        else if (!/\S+@\S+\.\S+/.test(formData.email)) errors.email = 'Geçerli bir e-posta girin.'
        if (!formData.message.trim()) errors.message = 'Mesaj alanı zorunludur.'

        if (Object.keys(errors).length > 0) {
            setFormErrors(errors)
            return
        }

        setSubmitted(true)
        setFormData({ name: '', email: '', message: '' })
        setTimeout(() => setSubmitted(false), 4000)
    }

    const projects = [
        {
            title: 'Fırat Kampüs Mobil Uygulaması',
            desc: 'Üniversite öğrencilerinin kampüs içerisinde sosyalleşebileceği ve profesyonel ağ kurabileceği mobil platform.',
            image: '/firat-kampus-ekran.jpg',
            tags: ['Flutter', 'Firebase', 'Dart'],
        },
        {
            title: 'SEEMP Automation',
            desc: 'Gemi endüstrisi sertifikasyon süreçlerini dijitalleştiren, SEEMP dokümanlarının otomatik oluşturulmasını sağlayan bir otomasyon projesi.',
            image: '/seemp-automation-ekran.jpg',
            tags: ['React', 'Spring Boot', 'PostgreSQL'],
        },
        {
            title: 'Crypto Trade Dashboard',
            desc: 'Binance API entegrasyonu ile anlık kripto para takibi yapan, soğuk cüzdan bağlantısıyla güvenli alım-satım işlemleri gerçekleştiren bir trading paneli.',
            image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&h=400&fit=crop',
            tags: ['React', 'Binance API', 'Web3'],
        },
        {
            title: 'E-Ticaret Platformu',
            desc: 'React ve Node.js ile geliştirilmiş tam kapsamlı bir e-ticaret uygulaması.',
            image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop',
            tags: ['React', 'Node.js', 'MongoDB'],
        },
        {
            title: 'Hava Durumu Uygulaması',
            desc: 'OpenWeather API kullanan responsive bir hava durumu uygulaması.',
            image: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=600&h=400&fit=crop',
            tags: ['React', 'API', 'Tailwind'],
        },
        {
            title: 'Portföy Sitesi',
            desc: 'Tailwind CSS ile hazırlanmış kişisel portföy web sitesi.',
            image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=600&h=400&fit=crop',
            tags: ['React', 'Tailwind', 'Vite'],
        },
    ]

    return (
        <div className="min-h-screen bg-surface dark:bg-surface-dark transition-colors duration-300">
            {/* Skip Link */}
            <a href="#main-content" className="skip-link">
                İçeriğe atla
            </a>

            {/* ===== NAVİGASYON ===== */}
            <header className="sticky top-0 z-50 backdrop-blur-lg bg-white/80 dark:bg-surface-dark/80 border-b border-gray-200/50 dark:border-gray-700/50">
                <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <a href="#" className="text-xl font-heading font-bold text-primary dark:text-primary-light tracking-tight">
                        &lt;Yusuf /&gt;
                    </a>

                    <div className="hidden sm:flex items-center gap-6">
                        <a href="#about" className="text-sm font-medium text-text-secondary dark:text-gray-300 hover:text-primary dark:hover:text-primary-light transition-colors">
                            Hakkımda
                        </a>
                        <a href="#projects" className="text-sm font-medium text-text-secondary dark:text-gray-300 hover:text-primary dark:hover:text-primary-light transition-colors">
                            Projelerim
                        </a>
                        <a href="#contact" className="text-sm font-medium text-text-secondary dark:text-gray-300 hover:text-primary dark:hover:text-primary-light transition-colors">
                            İletişim
                        </a>
                        <Link to="/ui-kit" className="text-sm font-medium text-accent dark:text-accent-light hover:text-accent-dark transition-colors">
                            UI Kit
                        </Link>
                        <Link to="/projects" className="text-sm font-medium text-accent dark:text-accent-light hover:text-accent-dark transition-colors">
                            Projeler (LAB-5)
                        </Link>
                    </div>

                    <button
                        onClick={() => setDark(!dark)}
                        className="p-2 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors cursor-pointer"
                        aria-label="Tema değiştir"
                    >
                        {dark ? (
                            <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
                            </svg>
                        ) : (
                            <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                            </svg>
                        )}
                    </button>
                </nav>
            </header>

            <main id="main-content">
                {/* ===== HAKKIMDA ===== */}
                <section id="about" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                    <div className="flex flex-col md:flex-row items-center gap-12">
                        <div className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden ring-4 ring-primary/20 dark:ring-primary-light/20 shadow-2xl shrink-0">
                            <img
                                src="/profil.jpg"
                                alt="Yusuf Yıldırım profil fotoğrafı"
                                className="w-full h-full object-cover"
                            />
                        </div>

                        <div className="text-center md:text-left">
                            <p className="text-sm font-semibold text-secondary dark:text-secondary-light uppercase tracking-widest mb-2">
                                Merhaba, ben
                            </p>
                            <h1 className="text-4xl md:text-5xl font-heading font-extrabold text-text-primary dark:text-text-inverse mb-4 leading-tight">
                                Yusuf Yıldırım
                            </h1>
                            <p className="text-lg text-text-secondary dark:text-gray-300 max-w-xl leading-relaxed mb-6">
                                Fırat Üniversitesi Yazılım Mühendisliği 3. sınıf öğrencisiyim. Mobil uygulama geliştirme alanında Flutter ve
                                Firebase teknolojilerini kullanarak bireysel ve ekip projeleri geliştirdim. Güncel olarak backend alanında
                                yoğunlaşarak projeler üretmekteyim. Geliştirme süreçlerini hızlandırmak ve kaliteyi artırmak amacıyla
                                yapay zeka araçlarını etkin ve bilinçli biçimde kullanmaktayım. Sürekli öğrenmeyi benimseyen, problem
                                çözme becerileri güçlü ve ekip çalışmasına uyumlu bir yazılım mühendisi adayıyım.
                            </p>
                            <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                                <Button variant="primary" size="md" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
                                    İletişime Geç
                                </Button>
                                <Button variant="ghost" size="md" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
                                    Projelerimi Gör
                                </Button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ===== PROJELERİM ===== */}
                <section id="projects" className="bg-gray-50 dark:bg-gray-900/50 py-20 transition-colors">
                    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-14">
                            <h2 className="text-3xl md:text-4xl font-heading font-bold text-text-primary dark:text-text-inverse mb-3">
                                Projelerim
                            </h2>
                            <p className="text-text-secondary dark:text-gray-400 max-w-2xl mx-auto">
                                Geliştirdiğim bazı öne çıkan projeler. Her biri farklı teknolojiler kullanılarak oluşturulmuştur.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                            {projects.map((project, i) => (
                                <Card
                                    key={i}
                                    variant={i % 3 === 0 ? 'elevated' : i % 3 === 1 ? 'outlined' : 'filled'}
                                    image={project.image}
                                    imageAlt={project.title}
                                    footer={
                                        <div className="flex flex-wrap gap-2">
                                            {project.tags.map((tag) => (
                                                <span
                                                    key={tag}
                                                    className="px-2.5 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary dark:bg-primary-light/10 dark:text-primary-light"
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    }
                                >
                                    <h3 className="text-lg font-heading font-semibold text-text-primary dark:text-text-inverse mb-2">
                                        {project.title}
                                    </h3>
                                    <p className="text-sm text-text-secondary dark:text-gray-400 leading-relaxed">
                                        {project.desc}
                                    </p>
                                </Card>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ===== İLETİŞİM ===== */}
                <section id="contact" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                    <div className="max-w-xl mx-auto">
                        <div className="text-center mb-10">
                            <h2 className="text-3xl md:text-4xl font-heading font-bold text-text-primary dark:text-text-inverse mb-3">
                                İletişim
                            </h2>
                            <p className="text-text-secondary dark:text-gray-400">
                                Bir projeniz mi var? Birlikte çalışalım!
                            </p>
                        </div>

                        {submitted && (
                            <Alert variant="success" dismissible className="mb-6">
                                Mesajınız başarıyla gönderildi! En kısa sürede size dönüş yapacağım.
                            </Alert>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                            <Input
                                id="name"
                                label="İsim"
                                placeholder="Adınız Soyadınız"
                                value={formData.name}
                                onChange={handleChange}
                                error={formErrors.name}
                            />
                            <Input
                                id="email"
                                label="E-posta"
                                type="email"
                                placeholder="ornek@email.com"
                                value={formData.email}
                                onChange={handleChange}
                                error={formErrors.email}
                                helpText="E-postanız hiçbir yerde paylaşılmayacaktır."
                            />
                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="message" className="text-sm font-medium text-text-primary dark:text-text-inverse">
                                    Mesaj
                                </label>
                                <textarea
                                    id="message"
                                    rows={4}
                                    placeholder="Mesajınızı yazın..."
                                    value={formData.message}
                                    onChange={handleChange}
                                    className={`
                    w-full px-4 py-2.5 rounded-lg border text-base
                    transition-all duration-200
                    bg-white dark:bg-surface-card-dark
                    text-text-primary dark:text-text-inverse
                    placeholder:text-text-muted
                    focus:outline-none focus:ring-2 focus:ring-offset-1
                    resize-none
                    ${formErrors.message
                                            ? 'border-error focus:ring-error/40 focus:border-error'
                                            : 'border-gray-300 dark:border-gray-600 focus:ring-primary-light focus:border-primary'
                                        }
                  `}
                                />
                                {formErrors.message && (
                                    <p className="text-sm text-error" role="alert">{formErrors.message}</p>
                                )}
                            </div>
                            <Button type="submit" variant="primary" size="lg" className="w-full">
                                Gönder
                            </Button>
                        </form>
                    </div>
                </section>
            </main>

            {/* ===== FOOTER ===== */}
            <footer className="border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-surface-dark transition-colors">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-sm text-text-muted">
                        &copy; {new Date().getFullYear()} Yusuf Yıldırım. Tüm hakları saklıdır.
                    </p>
                    <Link to="/ui-kit" className="text-sm text-primary dark:text-primary-light hover:underline">
                        UI Kit Sayfası →
                    </Link>
                </div>
            </footer>
        </div>
    )
}
