# GestObras — Sistema de Gestión de Obras

## Documentación del Proyecto

---

## 1. Descripción General

**GestObras** es una aplicación web de gestión de proyectos de construcción desarrollada como Single Page Application (SPA) con React, TypeScript y Tailwind CSS. Permite a una constructora administrar de forma integral sus proyectos, planos, documentos, usuarios y reportes desde una interfaz unificada, moderna y profesional.

La aplicación funciona 100% en el frontend sin necesidad de backend: todos los datos se almacenan de forma persistente en `localStorage` del navegador.

---

## 2. Problemas que Resuelve para una Constructora

### 2.1. Desorganización de información de proyectos

**Problema:** Las constructoras manejan múltiples proyectos simultáneamente con información dispersa en correos, carpetas compartidas, hojas de cálculo y papel. Esto genera pérdida de datos, versiones desactualizadas y dificultad para encontrar información crítica.

**Solución:** GestObras centraliza toda la información en un solo lugar:
- Cada proyecto tiene su propia ficha con datos completos (cliente, ubicación, fechas, presupuesto, avance)
- Los planos, documentos y evidencias fotográficas están vinculados directamente al proyecto
- Búsqueda instantánea por nombre, cliente, tipo o responsable

### 2.2. Falta de visibilidad del avance real

**Problema:** Sin una herramienta centralizada, los gerentes y supervisores no tienen visibilidad en tiempo real del avance de cada obra respecto a lo planificado. Los retrasos se detectan tarde.

**Solución:** El sistema ofrece:
- **Dashboard ejecutivo** con 6 indicadores clave (KPI): proyectos activos, avance promedio, presupuesto total, proyectos en riesgo, hitos próximos y tareas vencidas
- **Gráficos comparativos** de avance planificado vs. real por actividad
- **Línea de tiempo de hitos** con estados visuales (completado, en progreso, pendiente, atrasado)
- **Sliders de avance** por actividad que permiten actualizar el progreso en tiempo real
- **Sistema de alertas** que identifica hitos atrasados, avance bajo lo esperado, documentos pendientes y riesgos presupuestarios

### 2.3. Pérdida y descontrol de planos

**Problema:** Los planos de obra sufren revisiones constantes. Sin control de versiones, los equipos pueden trabajar sobre versiones obsoletas, generando errores costosos en obra.

**Solución:** Módulo de planos con:
- Registro de cada plano con nombre, tipo (Arquitectura, Estructura, Instalaciones, Técnico), versión, autor y fecha
- **Subida de nuevas versiones** con incremento automático del número de versión
- Historial de versiones disponible
- Cada plano vinculado a su proyecto correspondiente

### 2.4. Documentación desorganizada

**Problema:** Los documentos de obra (contratos, licencias, permisos, informes, presupuestos) se pierden, no tienen control de aprobación y no se sabe cuáles están vigentes o pendientes.

**Solución:** Gestión documental completa con:
- Registro de documentos con estado (Pendiente, Revisión, Aprobado)
- Cambio de estado con un clic
- Búsqueda por nombre, proyecto o tipo
- Estadísticas en tiempo real: total, aprobados, en revisión, pendientes
- Soporte para archivos PDF, Word, Excel e imágenes
- Descarga directa de documentos

### 2.5. Dificultad para la toma de decisiones

**Problema:** Los directivos de la constructora no tienen dashboards consolidados que les permitan tomar decisiones informadas rápidamente.

**Solución:** Dashboard ejecutivo con:
- Filtros por proyecto y rango temporal (7, 14, 30 días o todo el periodo)
- Widgets colapsables para personalizar la vista
- Gráficos de avance por proyecto, distribución por tipo y gastos vs. planificado
- Exportación de reportes a CSV

### 2.6. Gestión de personal ineficiente

**Problema:** No existe un registro centralizado de los trabajadores asignados a cada proyecto, sus roles y su estado.

**Solución:** Módulo de usuarios con:
- Registro de personal con nombre, email, teléfono, rol (Administrador, Supervisor, Ingeniero, Operario) y proyecto asignado
- Activación/desactivación de usuarios con un clic
- Edición inline de rol y proyecto
- Búsqueda por nombre, email, rol o proyecto
- Estadísticas: total, activos, administradores, ingenieros

### 2.7. Falta de evidencia fotográfica organizada

**Problema:** Las fotos de avance de obra se toman con celulares personales, se pierden en chats de WhatsApp y no quedan vinculadas al proyecto ni a la fecha.

**Solución:** Módulo de evidencias con:
- Subida de fotografías vinculadas a cada proyecto
- Descripción y fecha por cada evidencia
- Visualización en galería con apertura en nueva pestaña
- Eliminación de evidencias incorrectas

---

## 3. Módulos del Sistema

### 3.1. Autenticación (Login)

- Formulario de inicio de sesión con usuario y contraseña
- Toggle de visibilidad de contraseña
- Indicador de carga animado
- Mensajes de validación

### 3.2. Dashboard Ejecutivo

- 6 tarjetas KPI con indicadores clave
- Filtros por proyecto y rango temporal
- Widgets colapsables: Hitos, Alertas, Tareas, Documentos, Gráficos
- Tareas críticas con checkbox de completado (persistente)
- Gráficos: barras (avance por proyecto), pastel (tipo de proyecto), líneas (gastos vs. planificado)

### 3.3. Gestión de Proyectos

- Listado en grid con tarjetas informativas
- Búsqueda por nombre o cliente
- Creación de nuevos proyecto con formulario completo:
  - Nombre, cliente, ubicación
  - Fechas de inicio y fin (con validación)
  - Imagen de portada (drag & drop, hasta 5MB)
  - Presupuesto en USD
- Detalle del proyecto con 4 pestañas:
  - **Resumen:** imagen, datos, barra de progreso
  - **Planos:** CRUD completo con upload de archivos
  - **Avance:** sliders por actividad con barras planificado vs. real
  - **Evidencias:** galería fotográfica con upload
- Acciones: Compartir (copia URL), Imprimir, Descargar resumen TXT

### 3.4. Gestión de Planos

- Vista detallada de cada plano
- Información: nombre, tipo, versión, fecha, autor, archivo
- Subida de nueva versión (auto-incremento de versión)
- Historial de versiones
- Eliminación con confirmación
- Acciones: Compartir, Imprimir, Descargar

### 3.5. Gestión de Documentos

- Tabla con búsqueda en tiempo real
- Formulario de creación colapsable
- Cambio de estado inline (Pendiente → Revisión → Aprobado)
- Estadísticas: Total, Aprobados, En Revisión, Pendientes
- Acciones por documento: Ver, Descargar, Editar estado, Eliminar

### 3.6. Gestión de Usuarios

- Tabla con búsqueda en tiempo real
- Formulario de creación colapsable con validación de email duplicado
- Toggle Activo/Inactivo con un clic
- Edición inline de rol y proyecto
- Estadísticas: Total, Activos, Administradores, Ingenieros

### 3.7. Reportes

- 4 tarjetas KPI: Proyectos Activos, Avance Promedio, Presupuesto Total, Meses Restantes
- 3 gráficos interactivos (Recharts)
- Exportación a CSV (descarga real)
- Exportación a PDF (vista de impresión)

---

## 4. Beneficios para la Constructora

### 4.1. Ahorro de Tiempo

| Actividad | Sin GestObras | Con GestObras |
|---|---|---|
| Buscar un plano | 15-30 min (revisar correos, carpetas) | 5 segundos (búsqueda instantánea) |
| Ver avance de un proyecto | Reunión + revisión de Excel | Dashboard en tiempo real |
| Generar reporte | 2-4 horas compilando datos | Exportar CSV en 1 clic |
| Asignar personal a proyecto | Llamadas y mensajes | Registro en 30 segundos |
| Controlar documentos vencidos | Revisión manual periódica | Alertas automáticas en dashboard |

### 4.2. Reducción de Errores

- **Versionado automático de planos:** Elimina el riesgo de trabajar con versiones obsoletas
- **Validación de datos:** Los formularios validan campos obligatorios, fechas lógicas y emails duplicados
- **Estados documentales:** Visibilidad inmediata de qué documentos están aprobados, pendientes o en revisión
- **Trazabilidad:** Cada elemento (plano, evidencia, documento) queda vinculado a su proyecto y fecha

### 4.3. Mejora en la Toma de Decisiones

- **Visibilidad ejecutiva:** Los gerentes ven el estado completo del portafolio en una pantalla
- **Detección temprana de riesgos:** El sistema identifica proyectos con avance bajo lo esperado y tareas vencidas
- **Datos para presupuestos:** El histórico de gastos vs. planificado alimenta mejores estimaciones futuras

### 4.4. Accesibilidad y Disponibilidad

- **Sin instalación:** Funciona en cualquier navegador web
- **Sin servidor:** No requiere infraestructura de backend (datos en localStorage)
- **Responsive:** Adaptable a desktop y tablet
- **Offline-ready:** Los datos persisten localmente sin necesidad de conexión

### 4.5. Profesionalismo

- **Interfaz moderna corporativa:** Diseño limpio con paleta slate/blue profesional
- **Reportes exportables:** CSV para análisis externo, PDF para presentaciones
- **Compartir proyectos:** Generación de enlaces directos a cada proyecto

---

## 5. Arquitectura Técnica

### 5.1. Stack Tecnológico

| Capa | Tecnología |
|---|---|
| Framework | React 18.3.1 |
| Lenguaje | TypeScript |
| Build | Vite 6.3.5 |
| Routing | React Router 7.13.0 |
| Estilos | Tailwind CSS 4.1.12 |
| Componentes UI | shadcn/ui (Radix UI) + 47 componentes |
| Iconos | Lucide React 0.487.0 |
| Gráficos | Recharts 2.15.2 |
| Notificaciones | Sonner 2.0.3 |
| Persistencia | localStorage (custom hooks) |
| Animations | Motion 12.23.24 |

### 5.2. Estructura de Datos (localStorage)

| Clave | Entidad | Contenido |
|---|---|---|
| `gestobras:dashboard:gestion-projects` | Proyectos | Array de proyectos con datos completos |
| `gestobras:dashboard:project-planos` | Planos | Array de planos con versionado |
| `gestobras:dashboard:project-evidencias` | Evidencias | Array de fotos con metadatos |
| `gestobras:dashboard:gestion-documentos` | Documentos | Array de documentos con estados |
| `gestobras:dashboard:gestion-usuarios` | Usuarios | Array de usuarios con roles |
| `gestobras:dashboard:filters` | Filtros | Preferencias de filtrado del dashboard |
| `gestobras:dashboard:widgets` | Widgets | Estado de colapso de widgets |
| `gestobras:dashboard:completedTasks` | Tareas | IDs de tareas completadas |

### 5.3. Rutas de la Aplicación

| Ruta | Página | Descripción |
|---|---|---|
| `/` | Login | Autenticación |
| `/dashboard` | Dashboard Proyectos | Listado de proyectos |
| `/dashboard-principal` | Dashboard Ejecutivo | Vista consolidada con KPIs |
| `/crear-proyecto` | Crear Proyecto | Formulario de alta |
| `/proyecto/:id` | Detalle Proyecto | 4 pestañas (Resumen, Planos, Avance, Evidencias) |
| `/proyecto/:id/plano/:planoId` | Detalle Plano | Info, versionado, acciones |
| `/documentos` | Documentos | CRUD documental |
| `/reportes` | Reportes | Gráficos y exportación |
| `/usuarios` | Usuarios | CRUD de personal |
| `*` | 404 | Página no encontrada |

---

## 6. Mapa de Botones y Funcionalidad

### 6.1. Cobertura Funcional

| Pantalla | Botones Totales | Funcionales | Cobertura |
|---|---|---|---|
| Login | 4 | 4 | 100% |
| Dashboard Proyectos | 4 | 4 | 100% |
| Dashboard Ejecutivo | 12+ | 12+ | 100% |
| Crear Proyecto | 6 | 6 | 100% |
| Detalle Proyecto | 15+ | 15+ | 100% |
| Detalle Plano | 6 | 6 | 100% |
| Documentos | 10+ | 10+ | 100% |
| Reportes | 2 | 2 | 100% |
| Usuarios | 10+ | 10+ | 100% |
| **Total** | **70+** | **70+** | **100%** |

### 6.2. Patrón de Acción Unificado

Cada botón en el sistema sigue un patrón consistente:

1. **onClick real** — Toda acción tiene un handler implementado
2. **Validación** — Los formularios validan datos antes de procesar
3. **Feedback (toast)** — Cada acción muestra confirmación visual (éxito/error/advertencia)
4. **Persistencia** — Los cambios se guardan automáticamente en localStorage
5. **Confirmación destructiva** — Las acciones de eliminación son inmediatas pero con toast de confirmación

---

## 7. Instalación y Uso

### 7.1. Requisitos

- Node.js 18+
- pnpm (recomendado) o npm

### 7.2. Instalación

```bash
# Clonar el proyecto
cd "Navigable Prototype for Project Management"

# Instalar dependencias
pnpm install

# Iniciar servidor de desarrollo
pnpm run dev

# Compilar para producción
pnpm run build
```

### 7.3. Acceso

1. Abrir `http://localhost:5174` (o el puerto que asigne Vite)
2. Ingresar cualquier usuario y contraseña no vacíos
3. Navegar por el menú lateral

---

## 8. Consideraciones y Limitaciones

### 8.1. Limitaciones Actuales

- **Sin backend real:** Los datos se almacenan en localStorage del navegador. No hay sincronización entre dispositivos ni usuarios.
- **Sin autenticación real:** Acepta cualquier combinación de usuario/contraseña no vacía.
- **Sin renderizado de PDF:** Los planos muestran un placeholder en lugar del documento real.
- **Reportes con datos estáticos:** Los gráficos de la página de Reportes usan datos hardcodeados, no datos dinámicos de los proyectos.
- **Sin roles de permisos:** Todos los usuarios tienen acceso completo a todas las funciones.

### 8.2. Mejoras Futuras Recomendadas

- Integración con backend (API REST o GraphQL) para persistencia centralizada
- Autenticación real con JWT y roles de usuario
- Renderizado de planos con visor PDF integrado
- Notificaciones push para hitos y tareas vencidas
- Módulo de presupuestos con seguimiento de gastos reales
- Calendario integrado con hitos y tareas
- Exportación de reportes a PDF con formato profesional
- Soporte multi-idioma (i18n)

---

## 9. Créditos

**GestObras** — Sistema de Gestión de Obras v1.0

Desarrollado como prototipo navegable para demostración de funcionalidades de gestión de proyectos de construcción.

Tecnologías: React, TypeScript, Tailwind CSS, Vite, Recharts, Lucide Icons, shadcn/ui.
