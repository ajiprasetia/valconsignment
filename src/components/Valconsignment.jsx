import { useState, useEffect } from "react";
import {
  FaWhatsapp,
  FaInstagram,
  FaLine,
  FaInfo,
  FaTiktok
} from "react-icons/fa";

export default function ValConsignmentLinkBio() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };

    document.addEventListener("mousemove", handleMouseMove);
    return () => document.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isModalOpen]);

  const handleLinkClick = (e, title, isExternal) => {
    if (title === "Informasi") {
      e.preventDefault();
      setIsModalOpen(true);
    } else if (isExternal) {
      return;
    } else {
      e.preventDefault();
      console.log("Clicked:", title);
    }
  };

  const links = [
    {
      icon: <FaWhatsapp />,
      title: "WhatsApp",
      description: "Jual beli Akun",
      href: "https://wa.me/6282267993389",
      isExternal: true,
    },
    {
      icon: <FaWhatsapp />,
      title: "WhatsAPP Channel",
      description: "Katalog Akun ready stock lengkap",
      href: "https://www.whatsapp.com/channel/0029Vb7Ct6D7dmeS1ZzPmT1Y/779",
      isExternal: true,
    },
    {
      icon: <FaLine />,
      title: "Line",
      description: "Jual beli Akun",
      href: "https://line.me/R/ti/p/%40436ocipp",
      isExternal: true,
    },
    {
      icon: <FaLine />,
      title: "Line",
      description: "Topup Valorant Point",
      href: "https://line.me/R/ti/p/%40986tbaue",
      isExternal: true,
    },
    {
      icon: <FaInstagram />,
      title: "Instagram",
      description: "Update seputar Valconsignment",
      href: "https://www.instagram.com/valconsignment_2/",
      isExternal: true,
    },
    {
      icon: <FaInstagram />,
      title: "Instagram",
      description: "Update stok akun terbaru",
      href: "https://www.instagram.com/valconsignment_3/",
      isExternal: true,
    },
     {
      icon: <FaTiktok />,
      title: "Tiktok",
      description: "Konten seputar Valorant",
      href: "https://www.tiktok.com/@valconsignment",
      isExternal: true,
    },
    {
      icon: <FaInfo />,
      title: "Informasi",
      description: "Baca informasi terbaru kami",
      href: "#",
      isExternal: false,
    },
  ];

  const particles = [
    { left: "10%", delay: "0s" },
    { left: "30%", delay: "2s" },
    { left: "50%", delay: "4s" },
    { left: "70%", delay: "1s" },
    { left: "90%", delay: "3s" },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;600;700&family=Orbitron:wght@700;900&display=swap');

        :root {
            --primary-red: #ff4655;
            --dark-bg: #0f1923;
            --darker-bg: #0a0e13;
            --card-bg: #1a2332;
            --accent-cyan: #00d4ff;
            --text-primary: #ece8e1;
            --text-secondary: #9fa8b0;
            --border-glow: rgba(255, 70, 85, 0.3);
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Rajdhani', sans-serif;
            background: var(--darker-bg);
            color: var(--text-primary);
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 2rem 1rem;
            position: relative;
            overflow-x: hidden;
        }

        #root {
            width: 100%;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
        }

        .bg-animation {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: -1;
            opacity: 0.2;
            background: 
                radial-gradient(circle at 20% 50%, var(--primary-red) 0%, transparent 50%),
                radial-gradient(circle at 80% 80%, var(--accent-cyan) 0%, transparent 50%),
                radial-gradient(circle at 40% 20%, var(--primary-red) 0%, transparent 50%);
            animation: bgPulse 15s ease-in-out infinite;
        }

        @keyframes bgPulse {
            0%, 100% { opacity: 0.15; }
            50% { opacity: 0.25; }
        }

        .particle {
            position: fixed;
            width: 4px;
            height: 4px;
            background: var(--primary-red);
            border-radius: 50%;
            opacity: 0.3;
            animation: float 10s infinite;
            z-index: -1;
        }

        @keyframes float {
            0%, 100% {
                transform: translateY(0) translateX(0);
                opacity: 0;
            }
            10% {
                opacity: 0.3;
            }
            90% {
                opacity: 0.3;
            }
            100% {
                transform: translateY(-100vh) translateX(50px);
                opacity: 0;
            }
        }

        .container {
            max-width: 680px;
            width: 100%;
            animation: fadeInUp 0.8s ease-out;
        }

        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        .profile {
            text-align: center;
            margin-bottom: 2.5rem;
        }

        .profile-image {
            width: 120px;
            height: 120px;
            margin: 0 auto 1.5rem;
            background: linear-gradient(135deg, var(--primary-red), var(--accent-cyan));
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 3.5rem;
            box-shadow: 0 0 40px rgba(255, 70, 85, 0.5);
            animation: profilePulse 3s ease-in-out infinite;
            position: relative;
            overflow: hidden;
        }

        .profile-image::before {
            content: '';
            position: absolute;
            top: -50%;
            left: -50%;
            width: 200%;
            height: 200%;
            background: linear-gradient(
                45deg,
                transparent 30%,
                rgba(255, 255, 255, 0.3) 50%,
                transparent 70%
            );
            animation: shimmer 3s infinite;
        }

        @keyframes profilePulse {
            0%, 100% {
                box-shadow: 0 0 40px rgba(255, 70, 85, 0.5);
                transform: scale(1);
            }
            50% {
                box-shadow: 0 0 60px rgba(255, 70, 85, 0.8);
                transform: scale(1.02);
            }
        }

        @keyframes shimmer {
            0% {
                transform: rotate(0deg);
            }
            100% {
                transform: rotate(360deg);
            }
        }

        .profile h1 {
            font-family: 'Orbitron', sans-serif;
            font-size: 2.5rem;
            font-weight: 900;
            background: linear-gradient(135deg, var(--text-primary), var(--primary-red));
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            letter-spacing: 3px;
            margin-bottom: 0.5rem;
        }

        .profile .subtitle {
            font-size: 1.1rem;
            color: var(--text-secondary);
            margin-bottom: 1rem;
        }

        .verified-badge {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            background: rgba(255, 70, 85, 0.1);
            border: 1px solid var(--border-glow);
            padding: 0.5rem 1.2rem;
            border-radius: 25px;
            font-size: 0.9rem;
            font-weight: 600;
            color: var(--primary-red);
            margin-top: 0.5rem;
        }

        .links {
            display: flex;
            flex-direction: column;
            gap: 1.2rem;
        }

        .link-item {
            background: var(--card-bg);
            border: 2px solid rgba(255, 70, 85, 0.2);
            border-radius: 15px;
            padding: 1.3rem 1.5rem;
            text-decoration: none;
            color: var(--text-primary);
            display: flex;
            align-items: center;
            gap: 1.2rem;
            transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
            position: relative;
            overflow: hidden;
            animation: linkFadeIn 0.6s ease-out backwards;
            cursor: pointer;
        }

        .link-item:nth-child(1) { animation-delay: 0.1s; }
        .link-item:nth-child(2) { animation-delay: 0.2s; }
        .link-item:nth-child(3) { animation-delay: 0.3s; }
        .link-item:nth-child(4) { animation-delay: 0.4s; }
        .link-item:nth-child(5) { animation-delay: 0.5s; }

        @keyframes linkFadeIn {
            from {
                opacity: 0;
                transform: translateX(-30px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }

        .link-item::before {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255, 70, 85, 0.1), transparent);
            transition: left 0.6s ease;
        }

        .link-item:hover::before {
            left: 100%;
        }

        .link-item:hover {
            transform: translateY(-5px) translateX(5px);
            border-color: var(--primary-red);
            box-shadow: 0 10px 40px rgba(255, 70, 85, 0.4);
            background: rgba(255, 70, 85, 0.05);
        }

        .link-icon {
            font-size: 2rem;
            flex-shrink: 0;
            width: 50px;
            height: 50px;
            display: flex;
            align-items: center;
            justify-content: center;
            background: rgba(255, 70, 85, 0.1);
            border-radius: 12px;
            transition: all 0.3s ease;
        }

        .link-item:hover .link-icon {
            background: var(--primary-red);
            transform: rotate(5deg) scale(1.1);
        }

        .link-content {
            flex: 1;
        }

        .link-title {
            font-size: 1.2rem;
            font-weight: 700;
            margin-bottom: 0.3rem;
            color: var(--text-primary);
        }

        .link-description {
            font-size: 0.9rem;
            color: var(--text-secondary);
        }

        .link-arrow {
            font-size: 1.5rem;
            color: var(--primary-red);
            transition: transform 0.3s ease;
        }

        .link-item:hover .link-arrow {
            transform: translateX(5px);
        }

        .modal {
            display: block;
            position: fixed;
            z-index: 1000;
            left: 0;
            top: 0;
            width: 100%;
            height: 100%;
            overflow: auto;
            background-color: rgba(10, 14, 19, 0.95);
            animation: fadeIn 0.3s ease;
        }

        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }

        .modal-content {
            background: var(--card-bg);
            margin: 5% auto;
            padding: 0;
            border: 2px solid var(--primary-red);
            border-radius: 15px;
            width: 90%;
            max-width: 700px;
            max-height: 85vh;
            overflow: hidden;
            box-shadow: 0 0 50px rgba(255, 70, 85, 0.5);
            animation: slideDown 0.4s ease;
        }

        @keyframes slideDown {
            from {
                transform: translateY(-50px);
                opacity: 0;
            }
            to {
                transform: translateY(0);
                opacity: 1;
            }
        }

        .modal-header {
            background: linear-gradient(135deg, rgba(255, 70, 85, 0.2), rgba(0, 212, 255, 0.2));
            padding: 1.5rem 2rem;
            display: flex;
            justify-content: space-between;
            align-items: center;
            border-bottom: 2px solid rgba(255, 70, 85, 0.3);
        }

        .modal-header h2 {
            font-family: 'Orbitron', sans-serif;
            font-size: 1.8rem;
            background: linear-gradient(135deg, var(--primary-red), var(--accent-cyan));
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            margin: 0;
        }

        .close {
            color: var(--text-secondary);
            font-size: 2.5rem;
            font-weight: bold;
            cursor: pointer;
            transition: all 0.3s ease;
            line-height: 1;
            width: 40px;
            height: 40px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 8px;
        }

        .close:hover,
        .close:focus {
            color: var(--primary-red);
            background: rgba(255, 70, 85, 0.1);
            transform: rotate(90deg);
        }

        .modal-body {
            padding: 2rem;
            overflow-y: auto;
            max-height: calc(85vh - 100px);
        }

        .modal-body h3 {
            color: var(--primary-red);
            font-family: 'Rajdhani', sans-serif;
            font-size: 1.3rem;
            font-weight: 700;
            margin-top: 1.5rem;
            margin-bottom: 0.8rem;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }

        .modal-body h3:first-child {
            margin-top: 0;
        }

        .modal-body p {
            color: var(--text-secondary);
            line-height: 1.8;
            margin-bottom: 1rem;
        }

        .modal-body ul {
            list-style: none;
            padding-left: 0;
            margin-bottom: 1.5rem;
        }

        .modal-body ul li {
            color: var(--text-secondary);
            padding: 0.6rem 0;
            padding-left: 1.8rem;
            position: relative;
            line-height: 1.6;
        }

        .modal-body ul li:before {
            content: "▸";
            color: var(--primary-red);
            position: absolute;
            left: 0;
            font-weight: bold;
        }

        .footer {
            text-align: center;
            margin-top: 3rem;
            padding-top: 2rem;
            border-top: 1px solid rgba(255, 70, 85, 0.1);
            color: var(--text-secondary);
            font-size: 0.9rem;
        }

        .footer a {
            color: var(--primary-red);
            text-decoration: none;
            font-weight: 600;
        }

        .footer a:hover {
            text-decoration: underline;
        }

        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }

        @media (max-width: 640px) {
            body {
                padding: 1.5rem 1rem;
            }

            .profile h1 {
                font-size: 2rem;
            }

            .profile-image {
                width: 100px;
                height: 100px;
                font-size: 3rem;
            }

            .link-item {
                padding: 1.2rem;
                gap: 1rem;
            }

            .link-icon {
                width: 45px;
                height: 45px;
                font-size: 1.8rem;
            }

            .link-title {
                font-size: 1.1rem;
            }

            .modal-content {
                margin: 10% auto;
                width: 95%;
            }

            .modal-header {
                padding: 1.2rem 1.5rem;
            }

            .modal-header h2 {
                font-size: 1.4rem;
            }

            .modal-body {
                padding: 1.5rem;
            }

            .modal-body h3 {
                font-size: 1.1rem;
            }
        }

        @media (max-width: 380px) {
            .profile h1 {
                font-size: 1.7rem;
            }

            .link-description {
                display: none;
            }
        }
      `}</style>

      <div className="bg-animation"></div>

      {/* Floating Particles */}
      {particles.map((particle, index) => (
        <div
          key={index}
          className="particle"
          style={{
            left: particle.left,
            animationDelay: particle.delay,
            transform: `translate(${mousePosition.x * (index + 1) * 0.3}px, ${mousePosition.y * (index + 1) * 0.3}px)`,
          }}
        ></div>
      ))}

      <div className="container">
        {/* Profile Section */}
        <div className="profile">
          <div className="profile-image">
            <img
              src="/logo.jpg"
              alt="ValConsignment Logo"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
                zIndex: 1,
              }}
            />
          </div>
          <h1>Valconsignment</h1>
          <p className="subtitle font-semibold">Jual Beli Akun Valorant Terpercaya</p>
          <div className="verified-badge">
            <span>✓</span>
            <span>Verified Seller</span>
          </div>
        </div>

        {/* Links Section */}
        <div className="links">
          {links.map((link, index) => (
            <a
              key={index}
              href={link.href}
              className="link-item"
              onClick={(e) => handleLinkClick(e, link.title, link.isExternal)}
              target={link.isExternal ? "_blank" : "_self"}
              rel={link.isExternal ? "noopener noreferrer" : ""}
            >
              <div className="link-icon">{link.icon}</div>
              <div className="link-content">
                <div className="link-title">{link.title}</div>
                <div className="link-description">{link.description}</div>
              </div>
              <div className="link-arrow">→</div>
            </a>
          ))}
        </div>

        {/* Modal */}
        {isModalOpen && (
          <div className="modal" onClick={() => setIsModalOpen(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h2>Announcement</h2>
                <span className="close" onClick={() => setIsModalOpen(false)}>
                  &times;
                </span>
              </div>
               <div className="modal-body" style={{ textAlign: 'justify' }}>
                <h3> Ketentuan Umum</h3>
                <p>
                  Akun Instagram utama Valconsignment saat ini sedang mengalami
                  kendala. Untuk sementara waktu: • @valconsignment_2 → update
                  seputar Valconsignment • @valconsignment_3 → update stok akun
                  terbaru • WhatsApp Channel Valconsignment → update stok akun
                  terbaru (lebih lengkap) Seluruh aktivitas jual, beli, dan
                  konsultasi tetap dilakukan melalui kontak resmi Valconsignment
                  seperti biasa. Terima kasih atas pengertian dan kepercayaan
                  kalian 🤍 - Valconsignment
                </p>

                <h3> Hubungi Kami</h3>
                <p>
                  Kami ingin menginformasikan bahwa WhatsApp utama
                  Valconsignment masih dalam tahap pemantauan, sehingga untuk
                  sementara waktu belum dapat digunakan secara optimal. Agar
                  komunikasi tetap berjalan lancar, seller dan buyer dapat
                  menghubungi kami melalui: WhatsApp backup: +62 822-6799-3389
                  atau bisa langsung klik link di bio kita 🙏 Seluruh pesan akan
                  tetap kami respon secepat mungkin melalui jalur tersebut. Kami
                  mohon maaf atas ketidaknyamanan yang terjadi dan sangat
                  menghargai pengertian serta kesabaran Anda 🙏 Terima kasih,
                  Valconsignment
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="footer">
          <p>© 2026 ValConsignment • Trusted since 2023</p>
        </div>
      </div>
    </>
  );
}
