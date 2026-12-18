import { Link } from 'react-router-dom';

import './Inicio.css';

import inicio1 from '../../assets/img/embudo.png';
import inicio2 from '../../assets/img/img_vcp1.png';
import inicio3 from '../../assets/img/costa.png';
import inicio4 from '../../assets/img/puente-urbano.png';
import inicio6 from '../../assets/img/puente-uruguai.png';
import inicio7 from '../../assets/img/VCPinicioportal.jpg';
import cucu from '../../assets/img/hotel-ventana.png';
import lagocentro from '../../assets/img/lagocentro.jpg';
import iglesia from '../../assets/img/vcp-postal.webp';

function Inicio() {
    return (
        <div className="inicio-page">
            <header className="inicio" style={{ backgroundImage: `url(${inicio7})` }}>
                <div className="inicio-text">
                    <h1>Todo Villa Carlos Paz,<spam className="heading-mark">en un solo lugar</spam></h1>
                    <p>Alojamiento, gastronomía, actividades, espectáculos y mucho más.</p>
                    <div className="button-group">
                        <button type="button" className="btn-1">Qué hacer hoy?</button>
                        <button type="button" className="btn-2">Anunciar gratis tu negocio</button>
                    </div>
                </div>
                <div className="inicio-banner-container">
                    <img src={inicio2} alt="Villa Carlos Paz" />
                </div>
            </header>

            <main className="main-inicio">
                <section>
                    <div className="section-heading">
                        <h2><span className="heading-mark br-heading-mark" aria-hidden="true"><span className="br-mark1"></span><span className="br-mark2"></span><span className="br-mark3"></span></span>Planificá tu viaje</h2>
                        <p>Elegí una categoría para empezar</p>
                    </div>

                    <div className="card-plan">
                        <article className="card">
                            <img src={inicio1} alt="Alojamiento" />
                            <h4>Donde alojarte</h4>
                            <p>Hoteles, cabañas, hostels y campings</p>
                            <Link className="card-link" to="/alojamientos">Ver más</Link>
                        </article>
                        <article className="card">
                            <img src={inicio6} alt="Que hacer" />
                            <h4>Que hacer</h4>
                            <p>Excursiones, espectáculos y aventura</p>
                            <Link className="card-link" to="/actividades">Ver más</Link>
                        </article>
                        <article className="card">
                            <img src={inicio3} alt="Donde comer" />
                            <h4>Donde comer</h4>
                            <p>Parrillas, cafés y cervecerías</p>
                            <Link className="card-link" to="/gastronomia">Ver más</Link>
                        </article>
                        <article className="card">
                            <img src={inicio4} alt="Espectáculos" />
                            <h4>Espectáculos</h4>
                            <p>Teatros, eventos y espectáculos</p>
                            <Link className="card-link" to="/espectaculos">Ver más</Link>
                        </article>
                    </div>
                </section>

                <div className="publi1" aria-label="Espacio disponible para publicidad">
                    Espacio disponible para Publicidad
                </div>

                <section className="imprecindibles">
                    <div className="section-heading">
                        <h2><span className="heading-mark br-heading-mark" aria-hidden="true"><span className="br-mark1"></span><span className="br-mark2"></span><span className="br-mark3"></span></span>Descubrí Villa Carlos Paz</h2>
                        <p>Lo que no te podés perder en tu visita</p>
                    </div>
                    <div className="imprecindibles-container">
                        <article className="card-impre">
                            <img src={cucu} alt="Reloj Cucú" />
                            <div className="card-impre-content">
                                <h3>Cerro de la Cruz</h3>
                                <p>Vista de toda la ciudad</p>
                                <Link className="card-impre-link" to="/paseos">Ver más <span>⌄</span></Link>
                            </div>
                        </article>
                        <article className="card-impre">
                            <img src={lagocentro} alt="Costanera Lago San Roque" />
                            <div className="card-impre-content">
                                <h3>Costanera Lago San Roque</h3>
                                <p>Paseos</p>
                                <Link className="card-impre-link" to="/paseos">Ver más <span>⌄</span></Link>
                            </div>
                        </article>
                        <article className="card-impre">
                            <img src={iglesia} alt="Parque Estancia La Quinta" />
                            <div className="card-impre-content">
                                <h3>Parque Estancia La Quinta</h3>
                                <p>Paseos</p>
                                <Link className="card-impre-link" to="/naturaleza">Ver más <span>⌄</span></Link>
                            </div>
                        </article>
                    </div>
                </section>

                <div className="publi2" aria-label="Espacio disponible para publicidad">
                    Espacio disponible para Publicidad
                </div>
            </main>
        </div>
    );
}

export default Inicio;
