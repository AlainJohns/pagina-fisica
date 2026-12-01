# Portafolio Web para la Enseñanza de la Física (Primer Borrador)

**Autor:** Juan Sebastián Ibazeta De la Rosa  
**Institución:** Universidad Nacional Mayor de San Marcos (UNMSM) — Licenciatura en Física (9no ciclo)  
**Contacto:** `juan.ibazeta1@unmsm.edu.pe`  
**Curso:** Metodología de la Enseñanza en Física — Dra. Silvia Marisel Espinoza Suárez (Noviembre 2026)

---

## 1. Correspondencia con `Módulo 4 TIC.pptx` (Diapositivas 13–15)

| Requisito de la actividad aplicativa | Implementación en el portafolio |
| --- | --- |
| **Selección de nivel (Diap. 13)** | Universitario · Pregrado (Ciencias e Ingeniería, 5.º–7.º ciclo, *Física Moderna*). |
| **Selección de tema (Diap. 13)** | **Interacción de la Radiación con la Materia y Atenuación** (fotones γ, electrones β⁻ e iones ¹²C con Pico de Bragg). |
| **Presentación del docente (Diap. 14)** | Sección `#presentacion`: perfil de 9no ciclo en la UNMSM, experiencia investigativa y de liderazgo en IEEE NPSS (`Geant4`) e INFISA, enfoque pedagógico y herramientas científicas (`Geant4`, `GATE`, `OpenTOPAS`, `OpenMC`, `Python`, `C++`, `LaTeX`). |
| **Recursos educativos (Diap. 14)** | Sección `#recursos`: guías/solucionarios en LaTeX, cuadernos Python/Colab, cápsulas audiovisuales, protocolos de laboratorio virtual y secuencia de sesión modelo. |
| **Metodologías activas (Diap. 14)** | Sección `#metodologias`: aterrizaje en 3 fases para **Flipped Classroom (FC)**, **Aprendizaje Basado en Casos (ABC)** y **Aprendizaje Orientado a Proyectos (AOP)**. |
| **TIC utilizadas (Diap. 7–12 y 14)** | Sección `#tic`: 8 herramientas filtrables por categoría (PhET, Physics Aviary/CloudLabs, Google Colab, Overleaf, Kahoot!/Quizizz, Google Classroom/Forms, Khan Academy/YouTube, Gemini/ChatGPT) + balance de ventajas y gestión de limitaciones. |

---

## 2. Vista previa local

Desde la carpeta del proyecto (`/home/juansebastian/Portafolio_web`), inicia un servidor estático sin dependencias:

```bash
python3 -m http.server 8080
```

Luego abre `http://localhost:8080` en tu navegador.

---

## 3. Publicar en Netlify

### Opción rápida (Drag & Drop)
1. Ingresa a [app.netlify.com](https://app.netlify.com/) e inicia sesión.
2. En **Sites → Add new site → Deploy manually**, arrastra únicamente los archivos web (`index.html`, `styles.css`, `script.js`), o crea una subcarpeta solo con esos tres archivos para no subir `Módulo 4 TIC.pptx`.
3. Netlify generará de inmediato tu enlace público `https://<nombre>.netlify.app`.

### Opción con repositorio Git
1. Sube este proyecto a GitHub (el archivo `.gitignore` ya excluye `*.pptx`).
2. En Netlify, selecciona **Import an existing project** y conecta el repositorio sin comando de *build* (sitio estático directo en `.`).

---

## 4. Guion estructurado de exposición (3 a 5 minutos — Viernes 04/12)

> **Meta de tiempo:** ~3.5 a 4 minutos recorriendo directamente las secciones de la web.

### 0:00 – 1:00 | Presentación, Nivel y Tema (Sección 01 y 02)
- *Qué mostrar:* Portada (`#presentacion`) y Ficha Didáctica (`#propuesta`).
- *Qué decir:*
  - «Buenos días, profesora y compañeros. Mi nombre es **Juan Sebastián Ibazeta De la Rosa**, soy estudiante de **9no ciclo de Física en la UNMSM**, investigador en formación en INFISA y jefe del área de Física Nuclear y Médica en IEEE NPSS, donde trabajo con códigos Monte Carlo como Geant4, GATE, OpenTOPAS y OpenMC.»
  - «Este primer borrador está dirigido a **nivel universitario de pregrado** (5.º a 7.º ciclo) en el tema de **Interacción de la Radiación con la Materia** —abarcando la atenuación exponencial de fotones, la dispersión de electrones β⁻ y el Pico de Bragg en iones de carbono.»

### 1:00 – 2:00 | Estructura y Recursos Educativos (Sección 03)
- *Qué mostrar:* Desplazar por `#recursos` y la tira **Secuencia de Sesión Modelo**.
- *Qué decir:*
  - «La propuesta articula guías y solucionarios en LaTeX, cuadernos ejecutables en Python/Google Colab, cápsulas audiovisuales breves y protocolos de laboratorio virtual en una secuencia **Antes · Durante · Después** pensada para una sesión de dos horas.»

### 2:00 – 3:00 | Metodologías Activas (Sección 04)
- *Qué mostrar:* Tarjetas `FC`, `ABC` y `AOP` en `#metodologias`.
- *Qué decir:*
  - «En **Metodologías Activas** integro **Aula Invertida** (cápsula y quiz previo en Quizizz, más *Peer Instruction* con Kahoot! y PhET en clase), **ABC** mediante un caso de diseño de blindaje bicapa bajo criterio ALARA para evitar radiación *Bremsstrahlung*, y **AOP**, donde los estudiantes implementan un modelo Monte Carlo 1D en Python y redactan su informe técnico en Overleaf.»

### 3:00 – 4:00 | TIC Utilizadas, Balance Crítico y Cierre (Secciones 05 y 06)
- *Qué mostrar:* Probar los filtros en `#tic` y mostrar el bloque inferior de Ventajas vs. Limitaciones.
- *Qué decir:*
  - «Finalmente, la sección **TIC Utilizadas** organiza 8 herramientas filtrables —como PhET, Physics Aviary, Google Colab, Overleaf, Kahoot!, Google Classroom e IA— junto con un análisis crítico: cómo potencian la visualización y seguridad experimental sin fuentes reales, y cómo mitigamos limitaciones usando herramientas web gratuitas y exigiendo verificación analítica frente a simulaciones e IA. Muchas gracias.»
