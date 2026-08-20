'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  ArrowRight,
  BarChart3,
  CalendarDays,
  Check,
  ChevronDown,
  Clock3,
  HeartHandshake,
  Globe2,
  Menu,
  MessageCircle,
  Palette,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  X,
  Zap,
} from 'lucide-react'

const features = [
  { icon: CalendarDays, title: 'Kullanışlı randevu sistemi', text: 'Çakışmaları önleyin, takviminizi ekibinizle birlikte kolayca yönetin.' },
  { icon: Users, title: 'Müşteri takibi', text: 'Müşteri notları, geçmiş işlemler ve tercihleri tek bir profilde toplayın.' },
  { icon: Palette, title: 'Ürün ve hizmet satışı', text: 'Hizmetlerinizi, ürünlerinizi ve satışlarınızı tek ekrandan takip edin.' },
  { icon: BarChart3, title: 'Geniş raporlama', text: 'Personel performansı ile gelir-gider verilerini anlaşılır raporlarla görün.' },
]

const plans = [
  { name: 'Başlangıç', price: '699', text: 'Küçük salonlar için temel araçlar.', items: ['1 kullanıcı', '500 müşteri kaydı', 'Online randevu formu', 'E-posta desteği'] },
  { name: 'Profesyonel', price: '1.299', text: 'Büyüyen salonlar için en popüler paket.', items: ['5 kullanıcı', 'Sınırsız müşteri kaydı', 'SMS hatırlatmaları', 'Detaylı raporlar'], featured: true },
  { name: 'Kurumsal', price: '2.499', text: 'Birden fazla şube ve ekip için.', items: ['Sınırsız kullanıcı', 'Çoklu şube yönetimi', 'Öncelikli destek', 'Özel entegrasyonlar'] },
]

export function BeautyCrmSite() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [language, setLanguage] = useState<'tr' | 'en'>('tr')
  const [chatOpen, setChatOpen] = useState(false)
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)
  const [contactSent, setContactSent] = useState(false)
  const [faqOpen, setFaqOpen] = useState<number | null>(0)

  const sendMessage = () => {
    if (!message.trim()) return
    setMessage('')
    setSent(true)
  }

  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <nav className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-md" aria-label="Ana navigasyon">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <Link href="#top" className="flex items-center gap-2 font-semibold tracking-tight" onClick={() => setMenuOpen(false)}>
            <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground"><Sparkles className="size-4" /></span>
            <span>Beauty<span className="text-primary">-CRM</span></span>
          </Link>
          <div className="hidden items-center gap-7 text-sm text-muted-foreground md:flex">
            <a href="#ozellikler" className="transition-colors hover:text-foreground">Özellikler</a>
            <a href="#nasil-calisir" className="transition-colors hover:text-foreground">Nasıl çalışır?</a>
            <Link href="/paketler" className="transition-colors hover:text-foreground">Paketler</Link>
            <a href="#sss" className="transition-colors hover:text-foreground">SSS</a>
          </div>
          <div className="hidden items-center gap-3 md:flex">
            <div className="flex items-center gap-1 rounded-full border border-border/80 bg-card p-1 text-xs font-semibold" aria-label="Dil seçimi">
              <Globe2 className="ml-2 size-3.5 text-muted-foreground" />
              <button type="button" onClick={() => setLanguage('tr')} className={`rounded-full px-2 py-1 transition-colors ${language === 'tr' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`} aria-pressed={language === 'tr'}>TR</button>
              <button type="button" onClick={() => setLanguage('en')} className={`rounded-full px-2 py-1 transition-colors ${language === 'en' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`} aria-pressed={language === 'en'}>EN</button>
            </div>
            <a href="#iletisim" className="text-sm font-medium text-muted-foreground hover:text-foreground">Bize ulaşın</a>
            <a href="#iletisim" className="rounded-full bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5">Ücretsiz deneyin <ArrowRight className="ml-1 inline size-4" /></a>
          </div>
          <button className="rounded-lg p-2 md:hidden" aria-label={menuOpen ? 'Menüyü kapat' : 'Menüyü aç'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        </div>
        {menuOpen && <div className="flex flex-col gap-4 border-t border-border/70 px-5 py-5 text-sm md:hidden"><div className="flex items-center gap-2"><Globe2 className="size-4 text-muted-foreground" /><span className="text-muted-foreground">Dil:</span><button type="button" onClick={() => setLanguage('tr')} className={`rounded-full px-3 py-1 ${language === 'tr' ? 'bg-primary text-primary-foreground' : 'bg-secondary'}`} aria-pressed={language === 'tr'}>Türkçe</button><button type="button" onClick={() => setLanguage('en')} className={`rounded-full px-3 py-1 ${language === 'en' ? 'bg-primary text-primary-foreground' : 'bg-secondary'}`} aria-pressed={language === 'en'}>English</button></div><a href="#ozellikler" onClick={() => setMenuOpen(false)}>Özellikler</a><a href="#nasil-calisir" onClick={() => setMenuOpen(false)}>Nasıl çalışır?</a><Link href="/paketler">Paketler</Link><a href="#sss" onClick={() => setMenuOpen(false)}>SSS</a><a href="#iletisim" className="rounded-full bg-primary px-4 py-3 text-center text-primary-foreground" onClick={() => setMenuOpen(false)}>Ücretsiz deneyin</a></div>}
      </nav>

      <section id="top" className="relative mx-auto grid max-w-7xl gap-12 px-5 pb-20 pt-16 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:px-8 lg:pb-28 lg:pt-24">
        <div className="relative z-10">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-accent px-3 py-1.5 text-xs font-semibold text-primary"><span className="size-1.5 rounded-full bg-primary" /> Güzellik salonları için yeni nesil CRM</div>
          <h1 className="max-w-3xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl lg:leading-[1.08]">{language === 'tr' ? <>Güzellik salonunuz için <span className="text-primary">sade, kullanışlı</span> ve güçlü takip programı.</> : <>A <span className="text-primary">simple, powerful</span> CRM for your beauty salon.</>}</h1>
          <p className="mt-6 max-w-xl text-pretty text-base leading-7 text-muted-foreground sm:text-lg">{language === 'tr' ? 'Beauty-CRM; randevularınızı, müşterilerinizi, ürün ve hizmet satışlarınızı tek bir ekrandan yönetir. En güçlü yanı ise personel performansından gelir-gider analizine uzanan kapsamlı raporlama yapısıdır.' : 'Beauty-CRM manages appointments, customers, product and service sales in one simple workspace. Track team performance and revenue-expense reports with clarity.'}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row"><a href="#iletisim" className="rounded-full bg-primary px-6 py-3.5 text-center text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/15 transition-transform hover:-translate-y-0.5">{language === 'tr' ? '14 gün ücretsiz başlayın' : 'Start free for 14 days'} <ArrowRight className="ml-2 inline size-4" /></a><a href="#ozellikler" className="rounded-full border border-border bg-card px-6 py-3.5 text-center text-sm font-semibold transition-colors hover:bg-accent">Nasıl çalıştığını görün</a></div>
          <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-xs text-muted-foreground"><span><Check className="mr-1 inline size-3.5 text-primary" />Kredi kartı gerekmez</span><span><Check className="mr-1 inline size-3.5 text-primary" />Kurulum yok</span><span><Check className="mr-1 inline size-3.5 text-primary" />Türkçe destek</span></div>
        </div>
        <div className="relative flex min-h-[420px] items-center justify-center lg:min-h-[500px]">
          <div className="absolute right-0 top-4 size-72 rounded-full bg-accent/80 blur-3xl lg:size-96" aria-hidden="true" />
          <div className="relative w-full max-w-md rounded-[2rem] border border-primary/10 bg-card p-4 shadow-2xl shadow-primary/10 sm:p-6">
            <div className="flex items-center justify-between"><div><p className="text-xs text-muted-foreground">Beauty-CRM kontrol paneli</p><h2 className="mt-1 text-lg font-semibold">Salonunuzun özeti</h2></div><div className="flex size-10 items-center justify-center rounded-full bg-accent text-primary"><BarChart3 className="size-5" /></div></div>
            <div className="mt-6 grid grid-cols-3 gap-2"><div className="rounded-2xl bg-accent p-3"><p className="text-xs text-muted-foreground">Bugünkü randevu</p><p className="mt-1 text-xl font-semibold text-primary">18</p></div><div className="rounded-2xl bg-secondary p-3"><p className="text-xs text-muted-foreground">Doluluk</p><p className="mt-1 text-xl font-semibold">82%</p></div><div className="rounded-2xl bg-secondary p-3"><p className="text-xs text-muted-foreground">Yeni müşteri</p><p className="mt-1 text-xl font-semibold">+6</p></div></div>
            <div className="mt-6 flex items-center justify-between"><p className="text-sm font-semibold">Bugünün akışı</p><span className="text-xs text-primary">Takvimi aç <ArrowRight className="ml-1 inline size-3" /></span></div>
            <div className="mt-3 flex flex-col gap-3">{[['09:30','Cilt bakımı','Derya Yılmaz','primary'],['11:00','Saç kesimi','Selin Kaya','secondary'],['13:30','Manikür','Buse Akın','secondary']].map(([time, service, person, color]) => <div key={time} className="flex items-center gap-3 rounded-2xl border border-border/70 p-3"><span className="w-11 text-xs font-medium text-muted-foreground">{time}</span><span className={`size-2 rounded-full ${color === 'primary' ? 'bg-primary' : 'bg-primary/30'}`} /><div className="min-w-0"><p className="truncate text-sm font-medium">{service}</p><p className="text-xs text-muted-foreground">{person}</p></div><ChevronDown className="ml-auto size-4 -rotate-90 text-muted-foreground" /></div>)}</div>
            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-border/70 pt-5"><div className="rounded-2xl bg-secondary p-3"><p className="text-xs text-muted-foreground">Bu ay gelir</p><p className="mt-1 text-lg font-semibold">₺84.620</p><p className="mt-1 text-xs text-primary">%18 artış</p></div><div className="rounded-2xl bg-accent p-3"><p className="text-xs text-muted-foreground">Ekip performansı</p><p className="mt-1 text-lg font-semibold">%91</p><p className="mt-1 text-xs text-primary">Detaylı rapor</p></div></div>
          </div>
        </div>
      </section>

      <section className="border-y border-border/70 bg-card"><div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-border/70 px-5 py-6 md:grid-cols-4 lg:px-8"><div className="p-3 text-center"><p className="text-2xl font-semibold text-primary">+2.500</p><p className="mt-1 text-xs text-muted-foreground">aktif salon</p></div><div className="p-3 text-center"><p className="text-2xl font-semibold text-primary">%32</p><p className="mt-1 text-xs text-muted-foreground">daha az no-show</p></div><div className="p-3 text-center"><p className="text-2xl font-semibold text-primary">4.9/5</p><p className="mt-1 text-xs text-muted-foreground">müşteri memnuniyeti</p></div><div className="p-3 text-center"><p className="text-2xl font-semibold text-primary">7/24</p><p className="mt-1 text-xs text-muted-foreground">erişilebilir sistem</p></div></div></section>

      <section id="ozellikler" className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28"><div className="max-w-2xl"><p className="text-sm font-semibold text-primary">İşiniz için tasarlandı</p><h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">Salon yönetiminin tüm parçaları, tek ekranda.</h2><p className="mt-4 leading-7 text-muted-foreground">Günlük operasyonu kolaylaştıran, ekibinizin hemen benimseyebileceği sade araçlar.</p></div><div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{features.map(({ icon: Icon, title, text }) => <article key={title} className="rounded-3xl border border-border/80 bg-card p-6 transition-shadow hover:shadow-lg hover:shadow-primary/5"><div className="flex size-11 items-center justify-center rounded-2xl bg-accent text-primary"><Icon className="size-5" /></div><h3 className="mt-5 font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p></article>)}</div></section>

      <section id="nasil-calisir" className="bg-primary text-primary-foreground"><div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-2 lg:items-center lg:px-8 lg:py-24"><div><p className="text-sm font-semibold text-primary-foreground/70">Başlamak çok kolay</p><h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">Daha düzenli bir salon için üç adım.</h2><p className="mt-5 max-w-md leading-7 text-primary-foreground/75">Karmaşık kurulumlara, uzun eğitimlere gerek yok. Beauty-CRM salonunuzun çalışma biçimine uyum sağlar.</p></div><div className="flex flex-col gap-7">{[['01','Hesabınızı oluşturun','İşletme bilgilerinizi girin, salonunuzu dakikalar içinde tanımlayın.'],['02','Ekibinizi davet edin','Çalışanlarınızı ekleyin ve herkesin takvimini tek yerde görün.'],['03','Salonunuzu büyütün','Raporları takip edin, müşterilerinizle daha güçlü ilişkiler kurun.']].map(([number,title,text]) => <div key={number} className="flex gap-5 border-b border-primary-foreground/15 pb-7 last:border-0 last:pb-0"><span className="font-mono text-sm text-primary-foreground/50">{number}</span><div><h3 className="font-semibold">{title}</h3><p className="mt-1 text-sm leading-6 text-primary-foreground/70">{text}</p></div></div>)}</div></div></section>

      <section id="paketler" className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28"><div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="text-sm font-semibold text-primary">Size uygun paket</p><h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">İhtiyacınız kadar, dilediğiniz zaman.</h2></div><Link href="/paketler" className="text-sm font-semibold text-primary">Tüm paket detayları <ArrowRight className="ml-1 inline size-4" /></Link></div><div className="mt-12 grid gap-4 lg:grid-cols-3">{plans.map((plan) => <article key={plan.name} className={`relative rounded-3xl border p-6 ${plan.featured ? 'border-primary bg-primary text-primary-foreground shadow-xl shadow-primary/15 lg:-translate-y-3' : 'border-border/80 bg-card'}`}>{plan.featured && <span className="absolute -top-3 left-6 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-primary">En çok tercih edilen</span>}<h3 className="text-lg font-semibold">{plan.name}</h3><p className={`mt-2 text-sm ${plan.featured ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>{plan.text}</p><p className="mt-7 text-4xl font-semibold">₺{plan.price}<span className={`text-sm font-normal ${plan.featured ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}> / ay</span></p><ul className={`mt-7 flex flex-col gap-3 text-sm ${plan.featured ? 'text-primary-foreground/85' : 'text-muted-foreground'}`}>{plan.items.map((item) => <li key={item}><Check className="mr-2 inline size-4 text-primary" />{item}</li>)}</ul><a href="#iletisim" className={`mt-8 block rounded-full px-4 py-3 text-center text-sm font-semibold ${plan.featured ? 'bg-primary-foreground text-primary' : 'border border-border hover:bg-accent'}`}>Paketi seç</a></article>)}</div></section>

      <section className="border-y border-border/70 bg-accent/40"><div className="mx-auto max-w-7xl px-5 py-20 lg:px-8"><div className="flex items-center gap-2 text-primary"><Star className="size-4 fill-current" /><Star className="size-4 fill-current" /><Star className="size-4 fill-current" /><Star className="size-4 fill-current" /><Star className="size-4 fill-current" /></div><blockquote className="mt-6 max-w-3xl text-2xl font-medium leading-snug tracking-tight sm:text-3xl">“Beauty-CRM ile randevu defterinden kurtulduk. Ekibim ne yapacağını biliyor, ben de salonun büyümesine odaklanabiliyorum.”</blockquote><div className="mt-6 flex items-center gap-3"><div className="flex size-10 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground">A</div><div><p className="text-sm font-semibold">Aslı Demir</p><p className="text-xs text-muted-foreground">Luna Beauty Studio, İstanbul</p></div></div></div></section>

      <section id="sss" className="mx-auto max-w-3xl px-5 py-20 lg:py-28"><p className="text-center text-sm font-semibold text-primary">Merak edilenler</p><h2 className="mt-3 text-center text-3xl font-semibold tracking-tight sm:text-4xl">Sıkça sorulan sorular</h2><div className="mt-10 flex flex-col divide-y divide-border">{[['Beauty-CRM nedir?','Beauty-CRM, güzellik salonlarının randevu, müşteri, ekip ve gelir takibini tek bir platformdan yapmasını sağlayan salon yönetim yazılımıdır.'],['Kurulum için teknik bilgi gerekir mi?','Hayır. Hesabınızı oluşturduktan sonra yönlendirmelerimizi takip ederek dakikalar içinde kullanmaya başlayabilirsiniz.'],['Ücretsiz deneme süresi var mı?','Evet. Tüm özellikleri 14 gün boyunca ücretsiz deneyebilir, deneme bitmeden istediğiniz pakete geçebilirsiniz.'],['Verilerim güvende mi?','Verileriniz güvenli sunucularda şifrelenir ve düzenli olarak yedeklenir. Hesabınıza sadece yetkilendirdiğiniz kişiler erişebilir.']].map(([q,a], index) => <div key={q} className="py-5"><button className="flex w-full items-center justify-between gap-4 text-left font-medium" onClick={() => setFaqOpen(faqOpen === index ? null : index)} aria-expanded={faqOpen === index}><span>{q}</span><ChevronDown className={`size-5 shrink-0 text-muted-foreground transition-transform ${faqOpen === index ? 'rotate-180' : ''}`} /></button>{faqOpen === index && <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">{a}</p>}</div>)}</div></section>

      <section id="iletisim" className="bg-secondary"><div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-[.8fr_1.2fr] lg:px-8"><div><p className="text-sm font-semibold text-primary">Tanışalım</p><h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Salonunuz için doğru çözümü birlikte bulalım.</h2><p className="mt-4 leading-7 text-muted-foreground">Sorularınız mı var? Ekibimiz size en uygun paketi önermek ve kuruluma yardımcı olmak için burada.</p><div className="mt-8 flex flex-col gap-4 text-sm text-muted-foreground"><span><MessageCircle className="mr-2 inline size-4 text-primary" />hello@beauty-crm.com</span><span><Clock3 className="mr-2 inline size-4 text-primary" />Hafta içi 09:00 – 18:00</span></div></div><form className="rounded-3xl border border-border/80 bg-card p-6 shadow-sm sm:p-8" onSubmit={(event) => { event.preventDefault(); setContactSent(true) }}><div className="grid gap-4 sm:grid-cols-2"><label className="flex flex-col gap-2 text-sm font-medium">Ad soyad<input required className="rounded-xl border border-input bg-background px-4 py-3 font-normal outline-none transition-shadow focus:ring-2 focus:ring-ring" placeholder="Adınız soyadınız" /></label><label className="flex flex-col gap-2 text-sm font-medium">E-posta<input required type="email" className="rounded-xl border border-input bg-background px-4 py-3 font-normal outline-none transition-shadow focus:ring-2 focus:ring-ring" placeholder="ornek@salon.com" /></label></div><label className="mt-4 flex flex-col gap-2 text-sm font-medium">Salonunuzdan bahsedin<textarea required className="min-h-28 resize-y rounded-xl border border-input bg-background px-4 py-3 font-normal outline-none transition-shadow focus:ring-2 focus:ring-ring" placeholder="Size nasıl yardımcı olabiliriz?" /></label><button className="mt-5 w-full rounded-full bg-primary px-5 py-3.5 text-sm font-semibold text-primary-foreground">{contactSent ? 'Mesajınız alındı' : 'Mesaj gönder'} <Send className="ml-1 inline size-4" /></button>{contactSent && <p className="mt-3 text-center text-sm text-primary">En kısa sürede size dönüş yapacağız.</p>}</form></div></section>

      <footer className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between lg:px-8"><p>© 2026 Beauty-CRM. Salonunuzun yeni çalışma arkadaşı.</p><div className="flex gap-5"><a href="#top" className="hover:text-foreground">Yukarı çık</a><Link href="/paketler" className="hover:text-foreground">Paketler</Link></div></footer>

      <button className="fixed bottom-5 right-5 z-50 flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-xl shadow-primary/25 transition-transform hover:scale-105" aria-label="Online mesajlaşmayı aç" onClick={() => setChatOpen(true)}><MessageCircle className="size-6" /></button>
      {chatOpen && <aside className="fixed bottom-5 right-5 z-50 w-[min(calc(100vw-2rem),360px)] overflow-hidden rounded-3xl border border-border bg-card shadow-2xl" aria-label="Online mesajlaşma"><div className="flex items-center justify-between bg-primary px-5 py-4 text-primary-foreground"><div><p className="font-semibold">Beauty-CRM destek</p><p className="text-xs text-primary-foreground/70">Genellikle birkaç dakika içinde yanıtlarız</p></div><button aria-label="Mesajlaşmayı kapat" onClick={() => setChatOpen(false)}><X className="size-5" /></button></div><div className="flex min-h-52 flex-col gap-3 p-4"><div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-secondary px-3 py-2 text-sm leading-5">Merhaba. Beauty-CRM hakkında nasıl yardımcı olabilirim?</div>{sent && <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-primary px-3 py-2 text-sm text-primary-foreground">Mesajınızı aldık. Ekibimiz kısa süre içinde size dönüş yapacak.</div>}</div><div className="flex gap-2 border-t border-border p-3"><input value={message} onChange={(event) => setMessage(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter' && !event.nativeEvent.isComposing && event.keyCode !== 229) sendMessage() }} className="min-w-0 flex-1 rounded-full border border-input bg-background px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring" placeholder="Mesajınızı yazın..." aria-label="Mesajınız" /><button onClick={sendMessage} className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground" aria-label="Mesaj gönder"><Send className="size-4" /></button></div></aside>}
    </main>
  )
}

export function PackagePage() {
  return <main className="min-h-screen bg-background text-foreground"><div className="mx-auto max-w-5xl px-5 py-12 lg:px-8"><Link href="/" className="text-sm font-semibold text-primary">← Ana sayfaya dön</Link><div className="mt-16 max-w-2xl"><p className="text-sm font-semibold text-primary">Beauty-CRM paketleri</p><h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">Salonunuz büyüdükçe, Beauty-CRM yanınızda.</h1><p className="mt-5 text-lg leading-7 text-muted-foreground">Şeffaf fiyatlandırma, gizli ücret yok. İhtiyacınıza uygun paketi seçin.</p></div><div className="mt-12 grid gap-5 lg:grid-cols-3">{plans.map((plan) => <article key={plan.name} className={`rounded-3xl border p-6 ${plan.featured ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-card'}`}><h2 className="text-xl font-semibold">{plan.name}</h2><p className={`mt-2 text-sm ${plan.featured ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>{plan.text}</p><p className="mt-8 text-4xl font-semibold">₺{plan.price}<span className="text-sm font-normal opacity-70"> / ay</span></p><ul className="mt-8 flex flex-col gap-4 text-sm">{plan.items.map((item) => <li key={item}><Check className="mr-2 inline size-4 text-primary" />{item}</li>)}</ul><Link href="/#iletisim" className={`mt-8 block rounded-full px-4 py-3 text-center text-sm font-semibold ${plan.featured ? 'bg-primary-foreground text-primary' : 'border border-border'}`}>İletişime geçin</Link></article>)}</div><div className="mt-16 grid gap-4 rounded-3xl bg-accent p-6 sm:grid-cols-3"><div><ShieldCheck className="size-5 text-primary" /><p className="mt-3 font-semibold">Güvenli altyapı</p><p className="mt-1 text-sm text-muted-foreground">Verileriniz güvende.</p></div><div><Zap className="size-5 text-primary" /><p className="mt-3 font-semibold">Hızlı başlangıç</p><p className="mt-1 text-sm text-muted-foreground">Dakikalar içinde hazır.</p></div><div><HeartHandshake className="size-5 text-primary" /><p className="mt-3 font-semibold">İnsan desteği</p><p className="mt-1 text-sm text-muted-foreground">İhtiyacınız olduğunda buradayız.</p></div></div></div></main>
}
