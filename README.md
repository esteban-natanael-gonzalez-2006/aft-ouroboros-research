# AFT-Ouroboros Research (`research.aft-ouroboros.org`)

Repositorio del portal científico formal y estrictamente no comercial de **AFT-Ouroboros Research**, liderado por **Esteban Natanael Gonzalez** (Investigador Independiente, Salta, República Argentina).

## Alcance científico

Este portal documenta exclusivamente resultados reproducibles, limitaciones metodológicas, hipótesis falsificadas y experimentos abiertos en dos líneas complementarias:

1. **Kernels deterministas en silicio *edge*, RTL y *bare-metal*:** aritmética sin multiplicadores (Mitchell LNS calibrado), contracciones bilineales lineales $\mathcal{O}(N)$ en álgebra de Clifford, kernels C99/ARM64 NEON y x86-64 SSE2 residentes en caché L1D (`0 malloc`), coprocesadores abiertos en SystemVerilog para Open RISC-V e inferencia *bare-metal* x86-64.
2. **Arquitecturas simplécticas de memoria constante y verificación formal:** contracción lineal de Descartes, mariposas simplécticas de Zak, control estadístico de cambio de régimen (`dTS + Page's CUSUM`), escalamiento en Cloud TPU v5e (JAX/XLA) y certificación formal multi-checker en **Lean 4**.

## Principios editoriales e integridad

- **Cero contenido comercial:** sin precios, sin embudos de ventas y con un único enlace discreto a la organización principal (`aft-ouroboros.org`) en el pie de página.
- **Etiquetado epistémico explícito:** separación estricta entre `[MEASURED]`, `[VERIFIED]`, `[FALSIFIED]` y `[OPEN]`, con declaración uniforme de hardware y envolvente de evaluación.
- **Aislamiento de dominios de silicio:** los micro-kernels residentes en L1D (~50K parámetros) nunca se extrapolan a LLMs de miles de millones de parámetros limitados por ancho de banda DRAM (*Roofline Model*).
- **Integridad y criptografía post-cuántica (PQC):**
  - Transporte servido detrás de **Cloudflare Hybrid Post-Quantum TLS 1.3 (`X25519MLKEM768`, NIST FIPS 203)**.
  - Manifiestos reproducibles con doble digest **`SHA-512` (FIPS 180-4) + `SHA3-512` (FIPS 202)** (junto con `SHA-256` heredado para interoperabilidad; aclarando rigurosamente que las funciones hash enfrentan aceleración cuadrática de Grover, no ruptura polinómica por Shor).
  - Hoja de ruta de firma post-cuántica de releases y artefactos con **NIST FIPS 204 (`ML-DSA`)** y **NIST FIPS 205 (`SLH-DSA`)**.

## Estructura de archivos

```text
.
├── CNAME               # Dominio personalizado: research.aft-ouroboros.org
├── index.html          # Portal científico estático (cero dependencias externas)
├── assets/
│   ├── styles.css      # Sistema de diseño compartido (Apple/Google azul, Light/Dark WCAG AA+)
│   └── theme.js        # Modo claro/oscuro, menú móvil, filtro epistémico, resumen ES/EN y copia
├── robots.txt          # Directivas de rastreo para buscadores académicos
├── sitemap.xml         # Mapa del sitio canónico
└── README.md           # Documentación del repositorio
```

## Vista previa local

El sitio es 100% estático y no requiere pasos de compilación ni dependencias externas:

```bash
python3 -m http.server 8081
```

Luego abrir `http://127.0.0.1:8081/` en el navegador.

## Contacto académico

- **Investigador principal:** Esteban Natanael Gonzalez (Salta, República Argentina)
- **Correo académico:** `research@aft-ouroboros.org`
- **Repositorios públicos:** [github.com/esteban-natanael-gonzalez-2006](https://github.com/esteban-natanael-gonzalez-2006)
