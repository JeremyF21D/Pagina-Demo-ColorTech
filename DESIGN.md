# DESIGN.md — Sistema de Diseño Minimalista ColorTech

## 1. Filosofía Visual
Estética minimalista técnica en modo oscuro de alto contraste, inspirada en laboratorios de ingeniería automotriz y diseño arquitectónico contemporáneo. Prioriza el espacio negativo amplio, bordes ultrafinos y superficies oscuras limpias donde los colores automotrices y el acento de marca destaquen con máxima precisión.

## 2. Paleta de Colores (Dark Mode)
- **Fondo Principal (Canvas):** `#08080A` (Negro profundo mate)
- **Superficie Elevada (Tarjetas / Modales):** `#121216` (Carbón oscuro)
- **Superficie Interactiva (Hover / Inputs):** `#1A1A20`
- **Acento Principal de Marca:** `#FF3B1D` (Naranja-rojo vibrante ColorTech)
- **Hover del Acento:** `#E02E12`
- **Texto Principal:** `#FFFFFF` (Blanco puro)
- **Texto Secundario / Descripciones:** `#A1A1AA` (Gris neutro técnico)
- **Texto Terciario / Etiquetas:** `#71717A`
- **Bordes y Divisores:** `rgba(255, 255, 255, 0.08)` (1px sólido sutil)
- **Borde Activo / Focus:** `rgba(255, 59, 29, 0.50)`

## 3. Tipografía y Jerarquía
- **Familia Principal:** `'Plus Jakarta Sans'`, `'Inter'`, sans-serif.
- **Familia Monoespaciada (Códigos OEM y Fórmulas):** `'JetBrains Mono'`, monospace.
- **Titular Hero (H1):** `3.5rem` (56px) en escritorio / `2.25rem` (36px) en móvil, peso `700` (Bold), tracking `-0.03em`, interlineado `1.1`.
- **Títulos de Sección (H2):** `2rem` (32px), peso `600` (SemiBold), tracking `-0.02em`.
- **Títulos de Tarjeta (H3):** `1.125rem` (18px), peso `600`.
- **Cuerpo de Texto:** `1rem` (16px), peso `400`, interlineado `1.6`.
- **Etiquetas Técnicas / Badges:** `0.75rem` (12px), mayúsculas, tracking `0.08em`.

## 4. Espaciado, Radios y Componentes
- **Ancho Máximo de Contenedor:** `1280px` centrado con padding lateral de `24px` (móvil) a `48px` (escritorio).
- **Espaciado Vertical entre Secciones:** `96px` a `120px` (aire arquitectónico).
- **Radio de Borde de Tarjetas:** `16px` (`rounded-2xl`).
- **Radio de Borde de Botones e Inputs:** `10px` (`rounded-xl`) o píldora (`9999px`) para filtros rápidos.
- **Botón Primario:** Fondo `#FF3B1D`, texto `#FFFFFF`, peso `600`, transición suave de `200ms`.
- **Botón Secundario:** Fondo transparente, borde `1px solid rgba(255,255,255,0.16)`, texto `#FFFFFF`, hover `#1A1A20`.
- **Efecto Glassmorphism (Navbar y CartDrawer):** `backdrop-filter: blur(16px)`, fondo `rgba(8, 8, 10, 0.80)`.

## 5. Reglas de Movimiento e Interacción
- Transiciones suaves con curvas desaceleradas (`cubic-bezier(0.16, 1, 0.3, 1)`).
- Elevación sutil en tarjetas de producto al pasar el cursor (`translateY(-2px)` y realce del borde).
- Prohibido usar sombras difusas pesadas de colores, degradados genéricos de fondo o animaciones bruscas.

## 6. Variante Clara de Laboratorio Técnico (Sección Buscador OEM)
Para secciones de consulta técnica y análisis de color (`OemColorFinder.jsx`), se emplea una variante clara de alto contraste que simula un laboratorio técnico automotriz y genera una transición nítida respecto al Hero oscuro:
- **Fondo de Sección (Canvas Claro):** `#F8FAFC` (Blanco alabastro técnico)
- **Superficie Elevada (Tarjetas / Inputs):** `#FFFFFF` (Blanco puro)
- **Superficie Técnica (Badges / Etiquetas OEM):** `#F1F5F9` (Gris técnico)
- **Texto Principal:** `#09090B` (Negro carbón profundo)
- **Texto Secundario:** `#52525B` (Gris pizarra)
- **Texto en Badges Monoespaciados:** `#18181B`
- **Bordes y Divisores:** `#E2E8F0` (`1px solid #E2E8F0`) con sombra suave (`shadow-sm`) y realce al hover (`#FF3B1D/50` + `shadow-md`).
- **Muestras de Color (Swatches):** Borde sutil `ring-1 ring-black/10` para asegurar definición en tonos claros como Blanco Polar.
- **Navbar Adaptativo sobre Sección Clara:** `bg-white/85 backdrop-blur-md border-b border-slate-200`, con textos e íconos en `#09090B`.