import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Button from '../components/Button'
import Input from '../components/Input'
import Card from '../components/Card'
import Alert from '../components/Alert'

export default function UIKit() {
    const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))

    useEffect(() => {
        document.documentElement.classList.toggle('dark', dark)
    }, [dark])

    return (
        <div className="min-h-screen bg-surface dark:bg-surface-dark transition-colors duration-300">
            {/* Header */}
            <header className="sticky top-0 z-50 backdrop-blur-lg bg-white/80 dark:bg-surface-dark/80 border-b border-gray-200/50 dark:border-gray-700/50">
                <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link to="/" className="text-sm font-medium text-text-secondary dark:text-gray-300 hover:text-primary dark:hover:text-primary-light transition-colors">
                            ← Portföy
                        </Link>
                        <h1 className="text-xl font-heading font-bold text-primary dark:text-primary-light">
                            UI Kit
                        </h1>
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

            <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">

                {/* ===== SECTION 1: BUTTONS ===== */}
                <section>
                    <h2 className="text-2xl font-heading font-bold text-text-primary dark:text-text-inverse mb-2">
                        Buttons
                    </h2>
                    <p className="text-text-secondary dark:text-gray-400 mb-8">
                        4 renk varyantı × 3 boyut varyantı ve durumlar.
                    </p>

                    {/* Variant 1: Color Variants (md) */}
                    <div className="mb-8">
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-text-muted mb-4">
                            Renk Varyantları
                        </h3>
                        <div className="flex flex-wrap gap-4">
                            <Button variant="primary">Primary</Button>
                            <Button variant="secondary">Secondary</Button>
                            <Button variant="danger">Danger</Button>
                            <Button variant="ghost">Ghost</Button>
                        </div>
                    </div>

                    {/* Variant 2: Size Variants */}
                    <div className="mb-8">
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-text-muted mb-4">
                            Boyut Varyantları
                        </h3>
                        <div className="flex flex-wrap items-end gap-4">
                            <Button variant="primary" size="sm">Small</Button>
                            <Button variant="primary" size="md">Medium</Button>
                            <Button variant="primary" size="lg">Large</Button>
                        </div>
                    </div>

                    {/* Variant 3: Disabled State */}
                    <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-text-muted mb-4">
                            Devre Dışı Durumu
                        </h3>
                        <div className="flex flex-wrap gap-4">
                            <Button variant="primary" disabled>Primary Disabled</Button>
                            <Button variant="secondary" disabled>Secondary Disabled</Button>
                            <Button variant="danger" disabled>Danger Disabled</Button>
                            <Button variant="ghost" disabled>Ghost Disabled</Button>
                        </div>
                    </div>
                </section>

                <hr className="border-gray-200 dark:border-gray-700" />

                {/* ===== SECTION 2: INPUTS ===== */}
                <section>
                    <h2 className="text-2xl font-heading font-bold text-text-primary dark:text-text-inverse mb-2">
                        Inputs
                    </h2>
                    <p className="text-text-secondary dark:text-gray-400 mb-8">
                        Farklı durumlar: normal, yardım metni, hata ve devre dışı.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl">
                        {/* Variant 4: Normal Input */}
                        <Input
                            id="uikit-name"
                            label="Normal Input"
                            placeholder="Değer girin..."
                        />

                        {/* Variant 5: Input with Help Text */}
                        <Input
                            id="uikit-email"
                            label="Yardım Metinli"
                            type="email"
                            placeholder="ornek@mail.com"
                            helpText="E-posta adresiniz hiçbir yerde paylaşılmayacaktır."
                        />

                        {/* Variant 6: Input with Error */}
                        <Input
                            id="uikit-password"
                            label="Hata Durumu"
                            type="password"
                            placeholder="Şifrenizi girin"
                            error="Şifre en az 8 karakter olmalıdır."
                        />

                        {/* Variant 7: Disabled Input */}
                        <Input
                            id="uikit-disabled"
                            label="Devre Dışı"
                            placeholder="Düzenlenemez"
                            disabled
                        />
                    </div>
                </section>

                <hr className="border-gray-200 dark:border-gray-700" />

                {/* ===== SECTION 3: CARDS ===== */}
                <section>
                    <h2 className="text-2xl font-heading font-bold text-text-primary dark:text-text-inverse mb-2">
                        Cards
                    </h2>
                    <p className="text-text-secondary dark:text-gray-400 mb-8">
                        3 farklı varyant: elevated, outlined, filled.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {/* Variant 8: Elevated Card */}
                        <Card
                            variant="elevated"
                            image="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop"
                            imageAlt="Elevated Card"
                            footer={<span className="text-xs text-text-muted">Elevated Varyant</span>}
                        >
                            <h3 className="text-lg font-heading font-semibold text-text-primary dark:text-text-inverse mb-2">
                                Elevated Card
                            </h3>
                            <p className="text-sm text-text-secondary dark:text-gray-400">
                                Gölge efekti ile yükseltilmiş kart bileşeni. Hover durumunda gölge artar.
                            </p>
                        </Card>

                        {/* Variant 9: Outlined Card */}
                        <Card
                            variant="outlined"
                            image="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&h=400&fit=crop"
                            imageAlt="Outlined Card"
                            footer={<span className="text-xs text-text-muted">Outlined Varyant</span>}
                        >
                            <h3 className="text-lg font-heading font-semibold text-text-primary dark:text-text-inverse mb-2">
                                Outlined Card
                            </h3>
                            <p className="text-sm text-text-secondary dark:text-gray-400">
                                Çerçeve ile tanımlı kart. Hover durumunda çerçeve rengi değişir.
                            </p>
                        </Card>

                        {/* Variant 10: Filled Card */}
                        <Card
                            variant="filled"
                            image="https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop"
                            imageAlt="Filled Card"
                            footer={<span className="text-xs text-text-muted">Filled Varyant</span>}
                        >
                            <h3 className="text-lg font-heading font-semibold text-text-primary dark:text-text-inverse mb-2">
                                Filled Card
                            </h3>
                            <p className="text-sm text-text-secondary dark:text-gray-400">
                                Arka plan dolgusu ile kart. Hafif bir renk zemininde görünür.
                            </p>
                        </Card>
                    </div>
                </section>

                <hr className="border-gray-200 dark:border-gray-700" />

                {/* ===== SECTION 4: ALERTS ===== */}
                <section>
                    <h2 className="text-2xl font-heading font-bold text-text-primary dark:text-text-inverse mb-2">
                        Alerts
                    </h2>
                    <p className="text-text-secondary dark:text-gray-400 mb-8">
                        4 renk varyantı ve kapatılabilir (dismissible) özelliği.
                    </p>

                    <div className="space-y-4 max-w-2xl">
                        {/* Variant 11: Info Alert */}
                        <Alert variant="info">
                            <strong>Bilgi:</strong> Bu bir bilgilendirme mesajıdır. Kullanıcıya genel bilgi verir.
                        </Alert>

                        {/* Variant 12: Success Alert */}
                        <Alert variant="success">
                            <strong>Başarılı:</strong> İşlem başarıyla tamamlandı.
                        </Alert>

                        {/* Variant 13: Warning Alert */}
                        <Alert variant="warning" dismissible>
                            <strong>Uyarı:</strong> Bu alan zorunludur. Bu alert kapatılabilir.
                        </Alert>

                        {/* Variant 14: Error Alert (Dismissible) */}
                        <Alert variant="error" dismissible>
                            <strong>Hata:</strong> Bir sorun oluştu. Lütfen tekrar deneyin. Bu alert kapatılabilir.
                        </Alert>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-surface-dark transition-colors">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
                    <p className="text-sm text-text-muted">
                        UI Kit — Lab4 Tailwind CSS Bileşen Kütüphanesi
                    </p>
                </div>
            </footer>
        </div>
    )
}
