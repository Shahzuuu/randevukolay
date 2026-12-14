"use client";

import { useMemo, useState } from "react";

type Appointment = { id: number; time: string; name: string; service: string; staff: string; status: string };

const initialAppointments: Appointment[] = [
  { id: 1, time: "09:30", name: "Zeynep Yılmaz", service: "Saç kesimi", staff: "Ayşe", status: "Onaylandı" },
  { id: 2, time: "10:30", name: "Elif Demir", service: "Manikür", staff: "Ayşe", status: "Onaylandı" },
  { id: 3, time: "11:30", name: "Merve Kaya", service: "Kaş tasarımı", staff: "Selin", status: "Bekliyor" },
  { id: 4, time: "13:00", name: "Derya Şahin", service: "Fön", staff: "Ayşe", status: "Onaylandı" },
];

const week = [
  { label: "Pzt", date: "14" }, { label: "Sal", date: "15" }, { label: "Çar", date: "16" },
  { label: "Per", date: "17" }, { label: "Cum", date: "18" }, { label: "Cmt", date: "19" }, { label: "Paz", date: "20" },
];

export default function Home() {
  const [appointments, setAppointments] = useState(initialAppointments);
  const [selectedDay, setSelectedDay] = useState("14");
  const [modalOpen, setModalOpen] = useState(false);
  const [customer, setCustomer] = useState("");
  const [service, setService] = useState("Saç kesimi");
  const [time, setTime] = useState("14:00");
  const [notice, setNotice] = useState("");

  const sorted = useMemo(() => [...appointments].sort((a, b) => a.time.localeCompare(b.time)), [appointments]);

  function addAppointment(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!customer.trim()) return;
    setAppointments((current) => [...current, {
      id: Date.now(), time, name: customer.trim(), service, staff: "Ayşe", status: "Onaylandı"
    }]);
    setCustomer("");
    setModalOpen(false);
    setNotice("Yeni randevu eklendi.");
    window.setTimeout(() => setNotice(""), 2800);
  }

  async function copyBookingLink() {
    const url = typeof window !== "undefined" ? window.location.origin + "/randevu" : "";
    try {
      await navigator.clipboard.writeText(url);
      setNotice("Demo bağlantısı kopyalandı.");
    } catch {
      setNotice("Bağlantı: " + url);
    }
    window.setTimeout(() => setNotice(""), 3000);
  }

  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand"><div className="brand-mark">r.</div><div className="brand-name">randevu<span>kolay</span></div></div>
        <div className="nav-label">MENÜ</div>
        <a className="nav-item active" href="#"><span className="nav-icon">▦</span> Genel Bakış</a>
        <a className="nav-item" href="#appointments"><span className="nav-icon">▣</span> Randevular</a>
        <a className="nav-item" href="#customers"><span className="nav-icon">♙</span> Müşteriler</a>
        <a className="nav-item" href="#services"><span className="nav-icon">✳</span> Hizmetler</a>
        <div className="nav-label">İŞLETMEM</div>
        <a className="nav-item" href="#booking"><span className="nav-icon">↗</span> Online Randevu</a>
        <a className="nav-item" href="#settings"><span className="nav-icon">⚙</span> Ayarlar</a>
        <div className="side-bottom">
          <div className="help-card"><strong>Yardıma mı ihtiyacınız var?</strong><p>RandevuKolay'ı kullanmaya başlamak için rehberimize göz atın.</p><button onClick={() => setNotice("Yardım merkezi yakında burada olacak.")}>Yardım merkezini aç ↗</button></div>
          <a className="nav-item" href="#profile"><span className="nav-icon">◉</span> Salonum · Demo hesap</a>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div><div className="eyebrow">PAZARTESİ, 14 ARALIK 2026</div><h1 className="page-title">Genel Bakış</h1></div>
          <div className="top-actions"><div className="date-chip">◷ &nbsp; 14 Aralık 2026</div><div className="avatar">SA</div></div>
        </header>

        <section className="welcome">
          <div><h2>Günaydın, Salon Ayşe 👋</h2><p>İşletmenizde bugün neler oluyor, birlikte bakalım.</p></div>
          <button className="primary" onClick={() => setModalOpen(true)}>＋ Yeni randevu</button>
        </section>

        <section className="stats">
          <div className="stat"><div className="stat-top">Bugünkü randevular <span className="stat-icon">▣</span></div><div className="stat-value">{appointments.length.toString().padStart(2, "0")}</div><div className="stat-foot"><span className="up">↑ 2</span> geçen haftaya göre</div></div>
          <div className="stat"><div className="stat-top">Toplam müşteriler <span className="stat-icon">♙</span></div><div className="stat-value">248</div><div className="stat-foot"><span className="up">↑ 12</span> bu ay yeni müşteri</div></div>
          <div className="stat"><div className="stat-top">Tahmini gelir <span className="stat-icon">₺</span></div><div className="stat-value">₺8.450</div><div className="stat-foot"><span className="up">↑ %8</span> geçen haftaya göre</div></div>
          <div className="stat"><div className="stat-top">Boş saatler <span className="stat-icon">◷</span></div><div className="stat-value">3</div><div className="stat-foot">Bugün hâlâ müsait</div></div>
        </section>

        <section className="content-grid">
          <div className="panel" id="appointments">
            <div className="panel-head"><div><h3 className="panel-title">Randevu takvimi</h3><div className="panel-sub">Haftalık görünüm · Aralık 2026</div></div><button className="text-button" onClick={() => setModalOpen(true)}>＋ Randevu ekle</button></div>
            <div className="day-strip">{week.map((d) => <button key={d.date} className={`day ${selectedDay === d.date ? "selected" : ""}`} onClick={() => setSelectedDay(d.date)}>{d.label}<b>{d.date}</b></button>)}</div>
            <div className="panel-head"><div><h3 className="panel-title">{selectedDay} Aralık · Günlük randevular</h3><div className="panel-sub">{appointments.length} randevu listeleniyor</div></div><span className="status">● Bugün</span></div>
            {sorted.length ? sorted.map((a) => <div className="appointment" key={a.id}><div className="appt-time">{a.time}</div><div className="appt-line" /><div className="appt-info"><strong>{a.name}</strong><span>{a.service} · {a.staff}</span></div><div><span className="service-tag">{a.status}</span></div></div>) : <div className="empty">Bu gün için henüz randevu yok.</div>}
          </div>

          <div className="right-stack">
            <div className="booking-card" id="booking"><small>✦ ONLINE RANDEVU SAYFANIZ</small><h3>Müşterileriniz size istedikleri zaman ulaşsın.</h3><p>Kişisel randevu bağlantınızı paylaşın, müşterileriniz uygun saatleri görsün.</p><div className="booking-link"><span>randevukolay.com/salonum</span><button className="copy-btn" onClick={copyBookingLink}>Kopyala</button></div></div>
            <div className="panel" id="customers"><div className="panel-head"><div><h3 className="panel-title">Son müşteriler</h3><div className="panel-sub">Yakın zamanda randevu alanlar</div></div><button className="text-button">Tümünü gör</button></div>
              <div className="customer"><div className="customer-avatar">ZY</div><div className="customer-info"><strong>Zeynep Yılmaz</strong><span>Bugün · Saç kesimi</span></div><span className="customer-count">12 ziyaret</span></div>
              <div className="customer"><div className="customer-avatar">ED</div><div className="customer-info"><strong>Elif Demir</strong><span>Bugün · Manikür</span></div><span className="customer-count">8 ziyaret</span></div>
              <div className="customer"><div className="customer-avatar">MK</div><div className="customer-info"><strong>Merve Kaya</strong><span>Bugün · Kaş tasarımı</span></div><span className="customer-count">5 ziyaret</span></div>
            </div>
          </div>
        </section>
      </main>

      <nav className="mobile-nav"><a className="active" href="#"><span>▦</span>Özet</a><a href="#appointments"><span>▣</span>Randevu</a><a href="#customers"><span>♙</span>Müşteri</a><a href="#booking"><span>↗</span>Paylaş</a></nav>

      {modalOpen && <div className="overlay" onClick={(e) => { if (e.target === e.currentTarget) setModalOpen(false); }}><form className="modal" onSubmit={addAppointment}><h2>Yeni randevu oluştur</h2><p>Müşterinizin randevu bilgilerini girin.</p><label className="field"><span>Müşteri adı</span><input autoFocus required value={customer} onChange={(e) => setCustomer(e.target.value)} placeholder="Örn. Ayşe Yılmaz" /></label><label className="field"><span>Hizmet</span><select value={service} onChange={(e) => setService(e.target.value)}><option>Saç kesimi</option><option>Manikür</option><option>Pedikür</option><option>Kaş tasarımı</option><option>Fön</option><option>Kirpik lifting</option></select></label><label className="field"><span>Saat</span><input type="time" required value={time} onChange={(e) => setTime(e.target.value)} /></label><div className="modal-actions"><button type="button" className="secondary" onClick={() => setModalOpen(false)}>Vazgeç</button><button type="submit" className="primary">Randevuyu kaydet</button></div></form></div>}
      {notice && <div style={{position:"fixed",bottom:24,right:24,background:"#263d2d",color:"#fff",padding:"12px 17px",borderRadius:10,fontSize:12,zIndex:10,boxShadow:"0 5px 20px #0002"}}>{notice}</div>}
    </div>
  );
}