import React from "react";
import "./App.css";

function App() {
  return (
    <div className="page">
      {/* ---------- HERO SECTION ---------- */}
      <header className="hero">
        <h1>م. أدهم موسى رضوان</h1>
        <p>مهندس معماري • مصمم داخلي</p>

        <div className="hero-buttons">
          <a href="#projects">مشاهدة الأعمال</a>
          <a href="#contact" className="outline">
            اتصل بي
          </a>
        </div>
      </header>

      {/* ---------- PROJECTS ---------- */}
      <section id="projects" className="section">
        <h2>المشاريع</h2>

        <div className="project-list">
          <div className="card">مشروع 1</div>
          <div className="card">مشروع 2</div>
          <div className="card">مشروع 3</div>
        </div>
      </section>

      {/* ---------- SERVICES ---------- */}
      <section id="services" className="section">
        <h2>الخدمات</h2>

        <div className="service-box">
          <h3>التصميم المعماري</h3>
          <p>تصميم مباني حديثة، سكنية، وتجارية بكل الاحترافية.</p>
        </div>

        <div className="service-box">
          <h3>التصميم الداخلي</h3>
          <p>تنسيق ديكور وزخارف ثلاثية الأبعاد Rendering & Modeling.</p>
        </div>

        <div className="service-box">
          <h3>اللاندسكيب</h3>
          <p>تصميم حدائق ومساحات خارجية بمناظر جذابة.</p>
        </div>
      </section>

      {/* ---------- CONTACT ---------- */}
      <section id="contact" className="section">
        <h2>تواصل معي</h2>

        <div className="social">
          <a href="#">Instagram</a>
          <a href="#">Facebook</a>
          <a href="#">LinkedIn</a>
          <a href="mailto:test@example.com">Email</a>
        </div>
      </section>

      {/* ---------- FOOTER ---------- */}
      <footer className="footer">
        <p>© جميع الحقوق محفوظة • م. أدهم موسى رضوان</p>
      </footer>
    </div>
  );
}

export default App;
