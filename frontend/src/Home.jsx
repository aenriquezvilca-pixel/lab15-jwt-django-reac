import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import './Pasteles.css'

const foto = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=700&q=80`

const pasteles = [
  {
    id: 1, emoji: '🎂', nombre: 'Torta de Chocolate',
    desc: 'Bizcocho húmedo con ganache de chocolate belga.', precio: 55,
    img: foto('photo-1578985545062-69928b1d9587'),
    comentarios: [
      { autor: 'Camila R.', estrellas: 5, texto: 'La mejor torta de chocolate que probé, súper húmeda y nada empalagosa.' },
      { autor: 'Diego M.', estrellas: 5, texto: 'Pedimos para el cumpleaños de mi mamá y desapareció en minutos.' },
    ],
  },
  {
    id: 2, emoji: '🍓', nombre: 'Torta de Fresa',
    desc: 'Crema chantilly y fresas frescas de temporada.', precio: 60,
    img: foto('photo-1565958011703-44f9829ba187'),
    comentarios: [
      { autor: 'Lucía P.', estrellas: 5, texto: 'Las fresas se sienten frescas y la crema es suavecita. Perfecta.' },
      { autor: 'Andrés V.', estrellas: 4, texto: 'Muy rica y bonita presentación, llegó a tiempo.' },
    ],
  },
  {
    id: 3, emoji: '🍰', nombre: 'Cheesecake de Frutos Rojos',
    desc: 'Base de galleta con salsa de frutos rojos.', precio: 48,
    img: foto('photo-1533134242443-d4fd215305ad'),
    comentarios: [
      { autor: 'Valeria S.', estrellas: 5, texto: 'Cremoso y con el toque ácido justo de la salsa. Me encantó.' },
      { autor: 'Jorge T.', estrellas: 4, texto: 'Muy buen cheesecake, repetiría sin dudarlo.' },
    ],
  },
  {
    id: 4, emoji: '🧁', nombre: 'Cupcakes de Vainilla (x6)',
    desc: 'Con frosting de crema de mantequilla.', precio: 36,
    img: foto('photo-1426869884541-df7117556757'),
    comentarios: [
      { autor: 'Fernanda L.', estrellas: 5, texto: 'Esponjosos y el frosting es una delicia. Ideales para regalar.' },
      { autor: 'Mateo C.', estrellas: 5, texto: 'A mis sobrinos les fascinaron, ya pedí otra caja.' },
    ],
  },
  {
    id: 5, emoji: '🍋', nombre: 'Pie de Limón',
    desc: 'Clásico pie con merengue italiano dorado.', precio: 42,
    img: foto('photo-1519915028121-7d3463d20b13'),
    comentarios: [
      { autor: 'Rosa H.', estrellas: 5, texto: 'Ácido y dulce en su punto, el merengue queda perfecto.' },
      { autor: 'Sebastián Q.', estrellas: 4, texto: 'Muy fresco, ideal para después del almuerzo.' },
    ],
  },
  {
    id: 6, emoji: '🥕', nombre: 'Torta de Zanahoria',
    desc: 'Con nueces y frosting de queso crema.', precio: 50,
    img: foto('photo-1621303837174-89787a7d4729'),
    comentarios: [
      { autor: 'Paola G.', estrellas: 5, texto: 'Jugosa, con nueces crocantes y un frosting espectacular.' },
      { autor: 'Luis A.', estrellas: 5, texto: 'No parecía de zanahoria, ¡estaba buenísima!' },
    ],
  },
  {
    id: 7, emoji: '❤️', nombre: 'Red Velvet',
    desc: 'Bizcocho aterciopelado con crema de queso.', precio: 58,
    img: foto('photo-1586788680434-30d324b2d46f'),
    comentarios: [
      { autor: 'Daniela B.', estrellas: 5, texto: 'Un color precioso y un sabor suave. Fue la estrella de la fiesta.' },
      { autor: 'Kevin O.', estrellas: 5, texto: 'La crema de queso es adictiva.' },
    ],
  },
  {
    id: 8, emoji: '☕', nombre: 'Tiramisú',
    desc: 'Capas de bizcocho con café y mascarpone.', precio: 46,
    img: foto('photo-1571877227200-a0d98ea607e9'),
    comentarios: [
      { autor: 'Mariana F.', estrellas: 5, texto: 'Cremoso, con el café en su punto. Un postre de restaurante.' },
      { autor: 'Rodrigo N.', estrellas: 4, texto: 'Muy rico, la porción es generosa.' },
    ],
  },
  {
    id: 9, emoji: '🍫', nombre: 'Brownies con Nueces',
    desc: 'Húmedos por dentro y crocantes por fuera.', precio: 28,
    img: foto('photo-1606313564200-e75d5e30476c'),
    comentarios: [
      { autor: 'Ximena D.', estrellas: 5, texto: 'Intensos de chocolate y con nueces bien tostadas.' },
      { autor: 'Bruno E.', estrellas: 5, texto: 'Los mejores brownies de Arequipa, sin duda.' },
    ],
  },
  {
    id: 10, emoji: '🍩', nombre: 'Donuts Glaseados (x4)',
    desc: 'Esponjosos, con glaseado y chispas de colores.', precio: 24,
    img: foto('photo-1551024601-bec78aea704b'),
    comentarios: [
      { autor: 'Sofía J.', estrellas: 4, texto: 'Suaves y frescos, con el glaseado justo.' },
      { autor: 'Nicolás Z.', estrellas: 5, texto: 'Mis hijos pidieron más. Muy ricos.' },
    ],
  },
  {
    id: 11, emoji: '🍪', nombre: 'Galletas Artesanales (x8)',
    desc: 'Con chispas de chocolate, horneadas al día.', precio: 22,
    img: foto('photo-1499636136210-6f4ee915583e'),
    comentarios: [
      { autor: 'Alejandra K.', estrellas: 5, texto: 'Crocantes por fuera y suaves por dentro, como deben ser.' },
      { autor: 'Gabriel W.', estrellas: 4, texto: 'Muy buenas para acompañar el café.' },
    ],
  },
  {
    id: 12, emoji: '🥐', nombre: 'Croissants de Mantequilla (x4)',
    desc: 'Hojaldrados y dorados, recién salidos del horno.', precio: 26,
    img: foto('photo-1555507036-ab1f4038808a'),
    comentarios: [
      { autor: 'Carolina Y.', estrellas: 5, texto: 'Hojaldre perfecto y mucho sabor a mantequilla.' },
      { autor: 'Hugo S.', estrellas: 5, texto: 'Ideales para el desayuno del domingo.' },
    ],
  },
]

const estrellasTexto = (n) => '★'.repeat(n) + '☆'.repeat(5 - n)

/* Imagen real; si no carga se muestra el emoji como respaldo */
function ImagenPastel({ src, emoji, alt }) {
  const [fallo, setFallo] = useState(false)
  if (fallo) return <div className="img-fallback">{emoji}</div>
  return <img src={src} alt={alt} loading="lazy" onError={() => setFallo(true)} />
}

function ModalPastel({ pastel, onClose }) {
  const [comentarios, setComentarios] = useState(
    pastel.comentarios.map((c) => ({ ...c, likes: 0, meGusta: false }))
  )
  const [meEncanta, setMeEncanta] = useState(false)
  const [totalCorazones, setTotalCorazones] = useState(
    pastel.comentarios.length * 7 + pastel.id * 3
  )
  const [rafaga, setRafaga] = useState(0)
  const [nuevaEstrellas, setNuevaEstrellas] = useState(5)
  const [nuevoTexto, setNuevoTexto] = useState('')

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const promedio = (
    comentarios.reduce((acc, c) => acc + c.estrellas, 0) / comentarios.length
  ).toFixed(1)

  const alternarMeEncanta = () => {
    setMeEncanta((v) => !v)
    setTotalCorazones((n) => (meEncanta ? n - 1 : n + 1))
    if (!meEncanta) setRafaga((r) => r + 1)
  }

  const alternarLikeComentario = (i) => {
    setComentarios((lista) =>
      lista.map((c, idx) =>
        idx === i
          ? { ...c, meGusta: !c.meGusta, likes: c.likes + (c.meGusta ? -1 : 1) }
          : c
      )
    )
  }

  const publicar = (e) => {
    e.preventDefault()
    if (!nuevoTexto.trim()) return
    const usuario = localStorage.getItem('usuario') || 'cliente'
    setComentarios((lista) => [
      { autor: usuario, estrellas: nuevaEstrellas, texto: nuevoTexto.trim(), likes: 0, meGusta: false },
      ...lista,
    ])
    setNuevoTexto('')
    setNuevaEstrellas(5)
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Cerrar">✕</button>

        <div className="modal-img">
          <ImagenPastel src={pastel.img} emoji={pastel.emoji} alt={pastel.nombre} />
          {rafaga > 0 && (
            <div className="burst" key={rafaga}>
              {['💖', '💗', '💕', '💘', '💖', '💗'].map((h, i) => (
                <span key={i} style={{ '--i': i }}>{h}</span>
              ))}
            </div>
          )}
        </div>

        <div className="modal-body">
          <h2>{pastel.nombre}</h2>
          <p className="modal-desc">{pastel.desc}</p>

          <div className="rating-row">
            <span className="stars big">{estrellasTexto(Math.round(promedio))}</span>
            <strong>{promedio}</strong>
            <span className="muted">({comentarios.length} opiniones)</span>
            <button
              className={`heart-btn ${meEncanta ? 'active' : ''}`}
              onClick={alternarMeEncanta}
            >
              {meEncanta ? '❤️' : '🤍'} {totalCorazones}
            </button>
          </div>

          <h4>Lo que dicen nuestros clientes</h4>
          <div className="comments">
            {comentarios.map((c, i) => (
              <div className="comment" key={i}>
                <div className="comment-head">
                  <span className="avatar">{c.autor[0]}</span>
                  <div>
                    <strong>{c.autor}</strong>
                    <div className="stars">{estrellasTexto(c.estrellas)}</div>
                  </div>
                  <button
                    className={`mini-heart ${c.meGusta ? 'active' : ''}`}
                    onClick={() => alternarLikeComentario(i)}
                  >
                    {c.meGusta ? '❤️' : '🤍'} {c.likes > 0 ? c.likes : ''}
                  </button>
                </div>
                <p>“{c.texto}”</p>
              </div>
            ))}
          </div>

          <form className="new-comment" onSubmit={publicar}>
            <div className="star-picker">
              <span>Tu calificación:</span>
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  type="button"
                  key={n}
                  className={n <= nuevaEstrellas ? 'on' : ''}
                  onClick={() => setNuevaEstrellas(n)}
                >
                  ★
                </button>
              ))}
            </div>
            <textarea
              rows="2"
              placeholder="Escribe tu comentario..."
              value={nuevoTexto}
              onChange={(e) => setNuevoTexto(e.target.value)}
            />
            <button type="submit" className="buy">Publicar comentario 💬</button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default function Home() {
  const [mensaje, setMensaje] = useState('Verificando token...')
  const [seleccionado, setSeleccionado] = useState(null)
  const navigate = useNavigate()
  const usuario = localStorage.getItem('usuario') || 'cliente'

  const cerrarSesion = () => {
    // Al cerrar sesión se elimina el token
    localStorage.removeItem('access')
    localStorage.removeItem('refresh')
    localStorage.removeItem('usuario')
    navigate('/', { replace: true })
  }

  useEffect(() => {
    const token = localStorage.getItem('access')
    // Se consume la ruta privada enviando el token como Bearer
    axios
      .get('http://127.0.0.1:8000/api/privado', {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setMensaje(res.data.mensaje))
      .catch(() => {
        // Token inválido o expirado: se elimina y se vuelve al login
        cerrarSesion()
      })
  }, [])

  return (
    <div className="home-page">
      <div className="bg-deco" aria-hidden="true">
        {['🍰', '🧁', '🍓', '🍩', '🍪', '🎂', '🍫', '🥐', '🍋', '🍰', '🧁', '🍩'].map((e, i) => (
          <span key={i} style={{ '--n': i }}>{e}</span>
        ))}
      </div>
      <header className="navbar">
        <div className="brand"><span className="brand-logo">DC</span> Dulce Capricho</div>
        <div className="nav-right">
          <span className="user">👤 {usuario}</span>
          <button className="logout" onClick={cerrarSesion}>Cerrar sesión</button>
        </div>
      </header>

      <section className="hero">
        <h1>Dulces Tentaciones</h1>
        <p>Elige tu antojo favorito y descubre lo que opinan nuestros clientes. Haz clic en una imagen para ver las opiniones.</p>
        <span className="badge">🔒 Servidor: {mensaje}</span>
      </section>

      <section className="grid">
        {pasteles.map((p) => (
          <article className="cake" key={p.id}>
            <div
              className="cake-img"
              onClick={() => setSeleccionado(p)}
              title="Ver opiniones"
            >
              <ImagenPastel src={p.img} emoji={p.emoji} alt={p.nombre} />
              <span className="cake-tag">⭐ Ver opiniones</span>
            </div>
            <h3>{p.nombre}</h3>
            <p>{p.desc}</p>
            <div className="cake-footer">
              <span className="price">S/ {p.precio}.00</span>
              <button className="buy">Pedir</button>
            </div>
          </article>
        ))}
      </section>

      <footer className="footer">© 2026 Dulce Capricho · Laboratorio 15 · JWT</footer>

      {seleccionado && (
        <ModalPastel pastel={seleccionado} onClose={() => setSeleccionado(null)} />
      )}
    </div>
  )
}
