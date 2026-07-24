# Actividad HCI · Página Web (React + Vite + TypeScript)

Entregable académico web sobre **Aplicación de Estándares de Interacción y Mitigación de la Fricción Cognitiva** — caso de estudio: Gestión de Identidad Soberana (DID) con abstracción de cuenta EIP-4337.

## Stack

- **Vite 5** — build ultrarrápido, HMR instantáneo
- **React 18** — UI declarativa
- **TypeScript** — tipos estrictos
- **CSS puro con variables** — sin frameworks de estilos externos, temas claro/oscuro nativos

## Requisitos previos

**Node.js 18 o superior.** Si no lo tienes, descarga la versión **LTS** desde https://nodejs.org

Verifica la instalación:
```bash
node --version   # debería mostrar v18+ o v20+
npm --version
```

## Instalar y correr en local

Desde esta carpeta (`pagina-hci-did-react`):

```bash
npm install       # instala dependencias (una sola vez)
npm run dev       # arranca el servidor de desarrollo
```

Se abrirá automáticamente en **http://localhost:5173**.

## Construir para producción

```bash
npm run build     # genera la carpeta dist/ optimizada
npm run preview   # sirve la carpeta dist/ para revisarla localmente
```

## Desplegar en tu servidor

Después de `npm run build`, sube todo el contenido de la carpeta **`dist/`** a la raíz pública de tu hosting (`public_html`, `www`, `htdocs`).

- **GitHub Pages / Netlify / Vercel**: conectan directo con este repo, detectan Vite y despliegan solos
- **Apache / Nginx**: sube `dist/` y agrega este `.htaccess` para el fallback SPA:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

## Estructura

```
pagina-hci-did-react/
├── package.json
├── vite.config.ts
├── tsconfig.json
├── tsconfig.node.json
├── index.html                    (entrada Vite)
├── public/
│   └── favicon.svg
└── src/
    ├── main.tsx                  (bootstrap React)
    ├── App.tsx                   (composición de secciones)
    ├── styles/
    │   └── globals.css           (paleta pergamino + tipografía)
    └── components/
        ├── Ribbon.tsx            (nav sticky + toggle tema)
        ├── Hero.tsx              (título y metadatos)
        ├── Introduction.tsx      (01 · objetivos académicos)
        ├── TheoryFramework.tsx   (02 · Sweller + triángulo SVG)
        ├── CaseStudy.tsx         (03 · DID + mockups)
        ├── HciSupport.tsx        (04 · sustento científico)
        ├── FeedbackForm.tsx      (05 · encuesta con localStorage)
        ├── References.tsx        (06 · 12 fuentes académicas)
        └── Footer.tsx            (autoras)
```

## Contenido de la página

1. **Hero** — Título de la actividad y metadatos académicos
2. **Introducción** — Los 3 objetivos exigidos
3. **Marco teórico** — Sweller (1988) con triángulo SVG interactivo de las 3 cargas
4. **Caso de estudio** — DID sin claves privadas, contraste antes/después, mockups de login, tarjeta de identidad y permisos
5. **Sustento científico** — Aplicación de TCC, ISO 9241-210 en 4 fases, Card Sorting (n=32) con 4 clusters, mitigación del estrés asíncrono
6. **Validación con usuarios** — Encuesta Likert de 3 escalas + comentario abierto, con **estadísticas agregadas en tiempo real** (guardadas en localStorage del navegador)
7. **Referencias** — 12 fuentes académicas
8. **Footer** — Autoras del trabajo

## Cumplimiento

- **ISO 9241-210:2019** — cuatro fases explícitas + validación con usuarios (fase 4)
- **WCAG 2.1 AA** — contraste ≥ 4.5:1, foco visible, semántica HTML, `role="radio"` en escalas Likert
- **Modo claro y modo oscuro** con toggle manual
- **Sin dependencias externas de estilo** — CSS puro con variables, sin Tailwind ni frameworks CSS
- **Cero cookies, cero backend** — las respuestas del formulario viven en localStorage del navegador
- **TypeScript estricto** — `strict: true`, `noUnusedLocals`, `noUnusedParameters`

## ¿Necesita backend?

**No para esta versión.** La encuesta actual guarda respuestas en el navegador del usuario, suficiente para la validación académica y demos individuales.

Si más adelante quieren **recolectar respuestas centralizadas** (para el profesor o análisis agregado real), puede añadirse un backend mínimo:
- **Opción A** — Serverless: función en Vercel/Netlify que escribe a un JSON o Google Sheets
- **Opción B** — Node.js + Express + SQLite: 3 archivos, ~50 líneas de código
- **Opción C** — Python + FastAPI: si prefieren el ecosistema Python

Avisen cuando quieran que se implemente.
