import React from "react";

// Links
const LINKS = {
  youtube: "https://www.youtube.com/channel/UCEkehQ934LbGNjHWL99z3Mw",
  discord: "https://discord.gg/sualink",
};

// Time com links
const TEAM = [
  {
    name: "Froggy",
    role: "Builder",
    avatar: "https://api.dicebear.com/9.x/lorelei/svg?seed=Kaleb",
    link: "https://www.youtube.com/@FROGG_OFC",
  },
  {
    name: "Vivendoz",
    role: "PvP",
    avatar: "https://api.dicebear.com/9.x/lorelei/svg?seed=M2",
    link: "https://www.youtube.com/@vivendoz",
  },
  {
    name: "Mario",
    role: "Fazendeiro",
    avatar: "https://api.dicebear.com/9.x/lorelei/svg?seed=M3",
    link: "#",
  },
];

// Button componente
const Button = ({ children, href, color }) => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer"
    style={{
      display: "inline-block",
      padding: "12px 24px",
      margin: "8px",
      borderRadius: "12px",
      textDecoration: "none",
      fontWeight: "bold",
      color: "#fff",
      background: color,
      transition: "transform 0.3s, box-shadow 0.3s",
      boxShadow: `0 4px 15px ${color}66`,
    }}
    onMouseEnter={(e) =>
      (e.currentTarget.style.transform = "translateY(-3px) scale(1.05)")
    }
    onMouseLeave={(e) =>
      (e.currentTarget.style.transform = "translateY(0) scale(1)")
    }
  >
    {children}
  </a>
);

// Caminho da logo e mapa (coloque dentro da pasta public)
const LOGO = "/logo.png";
const MAPA = "/mapa.png";

export default function App() {
  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        background: "linear-gradient(180deg,#0d0d0d,#111)",
        color: "white",
        minHeight: "100vh",
      }}
    >
      {/* Header */}
      <header
        style={{
          padding: "20px 40px",
          borderBottom: "1px solid rgba(255,255,255,0.1)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          position: "sticky",
          top: 0,
          background: "rgba(0,0,0,0.85)",
          zIndex: 10,
        }}
      >
        <img
          src={LOGO}
          alt="TF Logo"
          style={{ height: "60px", marginRight: "15px" }}
        />
        <h1 style={{ margin: 0, fontSize: "1.6em" }}>TRI FRONTEIRA</h1>
        <nav>
          <Button href={LINKS.youtube} color="#FF0000">
            YouTube
          </Button>
          <Button href={LINKS.discord} color="#5865F2">
            Discord
          </Button>
        </nav>
      </header>

      {/* Hero com mapa */}
      <section
        style={{
          padding: "80px 20px",
          textAlign: "center",
          background: "radial-gradient(circle at top left, #222, #111)",
        }}
      >
        <h2 style={{ fontSize: "3em", margin: "0 0 20px 0", lineHeight: 1.2 }}>
          PvP, Trolagens, Construções e entretenimento
        </h2>
        <p
          style={{
            fontSize: "1.2em",
            opacity: 0.85,
            maxWidth: "700px",
            margin: "0 auto 30px auto",
          }}
        >
          Bem-vindo ao site da série <strong>TF1</strong>! Aqui você vai saber
          das informações primeiro, e vídeos exclusivos!
        </p>
        <div>
          <Button href={LINKS.youtube} color="#FF0000">
            Assistir Agora
          </Button>
          <Button href={LINKS.discord} color="#5865F2">
            Junte-se ao Discord
          </Button>
        </div>

        {/* Imagem do mapa */}
        <div style={{ marginTop: "50px" }}>
          <img
            src={MAPA}
            alt="Mapa TF1"
            style={{
              maxWidth: "90%",
              borderRadius: "15px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.7)",
            }}
          />
          <p
            style={{
              marginTop: "15px",
              fontWeight: "bold",
              fontSize: "1.2em",
              opacity: 0.9,
            }}
          >
            MAPA OFICIAL DA SÉRIE
          </p>
        </div>
      </section>

      {/* Time */}
      <section style={{ padding: "60px 20px", background: "#111" }}>
        <h2
          style={{
            fontSize: "2.5em",
            textAlign: "center",
            marginBottom: "40px",
          }}
        >
          Quem faz a TF1
        </h2>
        <div
          style={{
            display: "flex",
            gap: "30px",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          {TEAM.map((member) => (
            <a
              key={member.name}
              href={member.link}
              target="_blank"
              rel="noreferrer"
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <div
                style={{
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "20px",
                  padding: "25px",
                  width: "220px",
                  textAlign: "center",
                  background: "rgba(255,255,255,0.03)",
                  transition: "transform 0.3s, box-shadow 0.3s",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform =
                    "translateY(-8px) scale(1.05)";
                  e.currentTarget.style.boxShadow =
                    "0 10px 25px rgba(0,0,0,0.6)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0) scale(1)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <img
                  src={member.avatar}
                  alt={member.name}
                  style={{
                    width: "80px",
                    borderRadius: "50%",
                    marginBottom: "15px",
                    border: "2px solid #fff",
                  }}
                />
                <h4 style={{ margin: "10px 0 5px 0" }}>{member.name}</h4>
                <p style={{ opacity: 0.8, margin: 0 }}>{member.role}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Seção de Temporadas */}
      <section
        style={{
          padding: "60px 20px",
          textAlign: "center",
          background: "#111",
        }}
      >
        <h2 style={{ fontSize: "2.5em", marginBottom: "40px" }}>Temporadas</h2>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "30px",
            flexWrap: "wrap",
          }}
        >
          {/* Temporada 1 - EM ANDAMENTO */}
          <div
            style={{
              width: "150px",
              background: "#222",
              borderRadius: "15px",
              padding: "20px",
              textAlign: "center",
              boxShadow: "0 5px 15px rgba(0,0,0,0.5)",
            }}
          >
            <img
              src="/temporada1.png"
              alt="TF1 Temporada 1"
              style={{ width: "80px", marginBottom: "15px" }}
            />
            <p style={{ fontWeight: "bold", color: "#00ffcc" }}>EM ANDAMENTO</p>
          </div>

          {/* Temporada 2 */}
          <div
            style={{
              width: "150px",
              background: "#222",
              borderRadius: "15px",
              padding: "20px",
              textAlign: "center",
              boxShadow: "0 5px 15px rgba(0,0,0,0.5)",
            }}
          >
            <img
              src="/temporada2.png"
              alt="TF2 Temporada 2"
              style={{ width: "80px", marginBottom: "15px" }}
            />
            <p style={{ fontWeight: "bold", color: "#ff5555" }}>EM BREVE</p>
          </div>

          {/* Temporada 3 */}
          <div
            style={{
              width: "150px",
              background: "#222",
              borderRadius: "15px",
              padding: "20px",
              textAlign: "center",
              boxShadow: "0 5px 15px rgba(0,0,0,0.5)",
            }}
          >
            <img
              src="/temporada3.png"
              alt="TF3 Temporada 3"
              style={{ width: "80px", marginBottom: "15px" }}
            />
            <p style={{ fontWeight: "bold", color: "#ff5555" }}>EM BREVE</p>
          </div>

          {/* Temporada 4 */}
          <div
            style={{
              width: "150px",
              background: "#222",
              borderRadius: "15px",
              padding: "20px",
              textAlign: "center",
              boxShadow: "0 5px 15px rgba(0,0,0,0.5)",
            }}
          >
            <img
              src="/temporada4.png"
              alt="TF4 Temporada 4"
              style={{ width: "80px", marginBottom: "15px" }}
            />
            <p style={{ fontWeight: "bold", color: "#ff5555" }}>EM BREVE</p>
          </div>
        </div>
      </section>

      {/* Rodapé */}
      <footer
        style={{
          textAlign: "center",
          padding: "20px",
          fontSize: "0.9em",
          background: "#0d0d0d",
          borderTop: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        © {new Date().getFullYear()} Tri Fronteira. Todos os direitos
        reservados.
      </footer>
    </div>
  );
}
