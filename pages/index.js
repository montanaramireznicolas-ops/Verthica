<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Verthica S.A.S</title>
    <style>
      body {
        font-family: "Poppins", sans-serif;
        margin: 0;
        padding: 0;
        background-color: #f5f5f5;
        color: #333;
      }

      header {
        background-color: #2e7d32;
        color: white;
        text-align: center;
        padding: 2rem 1rem;
      }

      header h1 {
        font-size: 2.5rem;
        margin: 0;
      }

      header p {
        font-size: 1.1rem;
        margin-top: 0.5rem;
      }

      main {
        padding: 2rem;
        display: flex;
        flex-direction: column;
        align-items: center;
      }

      .producto {
        background: white;
        border-radius: 15px;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        max-width: 700px;
        text-align: center;
        margin-bottom: 2rem;
        padding: 1.5rem;
      }

      .producto img {
        width: 100%;
        border-radius: 15px;
      }

      .producto h2 {
        color: #2e7d32;
        margin: 1rem 0 0.5rem;
      }

      .producto p {
        margin: 0.5rem 0;
        font-size: 1rem;
      }

      footer {
        background-color: #1b5e20;
        color: white;
        text-align: center;
        padding: 1.5rem;
      }

      footer p {
        margin: 0.3rem 0;
      }

      .redes {
        margin-top: 0.8rem;
        display: flex;
        justify-content: center;
        gap: 1.5rem;
      }

      .redes a {
        color: white;
        text-decoration: none;
        font-weight: bold;
        display: flex;
        align-items: center;
        gap: 0.3rem;
      }

      .redes a:hover {
        text-decoration: underline;
      }

      .icono {
        font-size: 1.2rem;
      }
    </style>
  </head>

  <body>
    <header>
      <h1>Verthica S.A.S</h1>
      <p>
        Diseñamos y construimos huertas verticales ecológicas para zonas urbanas
        sostenibles.
      </p>
    </header>

    <main>
      <div class="producto">
        <img src="tu_imagen_aqui.jpg" alt="Huerta Vertical Verthica" />
        <h2>Huerta Vertical Ecológica</h2>
        <p>
          Estructura elaborada en guadua rolliza y tela geotextil, ideal para
          espacios urbanos sostenibles.
        </p>
        <p><strong>Precio de venta:</strong> $450.000 por m²</p>
      </div>
    </main>

    <footer>
      <p>© 2025 Verthica S.A.S — Todos los derechos reservados</p>

      <div class="redes">
        <a
          href="https://www.instagram.com/verthica_s.a.s"
          target="_blank"
          class="icono"
          >📷 <strong>Instagram</strong></a
        >
        <a
          href="https://www.facebook.com/verthicasas"
          target="_blank"
          class="icono"
          >📘 <strong>Facebook</strong></a
        >
        <a href="mailto:verthicasas@gmail.com" class="icono"
          >📩 <strong>Gmail</strong></a
        >
      </div>
    </footer>
  </body>
</html>
