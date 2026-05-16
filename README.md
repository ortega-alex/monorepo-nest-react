# NestJS + React Monorepo

Monorepo con Turbo que contiene un backend NestJS y un frontend React.

## Estructura

```
nestjs-react/
├── apps/
│   ├── api/          # Backend NestJS
│   └── web/          # Frontend React + Vite
├── node_modules/    # Dependencias compartidas
├── package.json      # Raíz del monorepo
├── turbo.json       # Configuración de Turbo
└── .gitignore       # Ignores del monorepo
```

## Requisitos

- Node.js 20+
- npm 10+

## Comandos

### Desarrollo

```bash
# Ejecuta ambos proyectos en paralelo (misma terminal)
npm run dev

# Ejecuta ambos proyectos en terminales separadas (Windows)
npm run start:dev
```

### Build

```bash
# Build de ambos proyectos
npm run build
```

### Linting

```bash
# Lint en todos los proyectos
npm run lint

# Lint con auto-fix
npm run lint:fix
```

### Formateo

```bash
# Formatea todos los archivos
npm run format

# Verifica formato sin modificar
npm run format:check
```

## Proyectos

### API (NestJS)

```bash
cd apps/api
npm run dev      # Desarrollo con hot-reload
npm run build    # Build de producción
npm run test     # Tests unitarios
```

### Web (React + Vite)

```bash
cd apps/web
npm run dev      # Desarrollo
npm run build    # Build de producción
npm run preview  # Preview del build
```

## Configuración

- **ESLint**: Configuración global en `eslint.config.js`, cada proyecto tiene su propia config en `apps/*/eslint.config.*`
- **Prettier**: Configuración en `.prettierrc`, reglas globales aplicadas a todos los proyectos
- **Turbo**: Configuración en `turbo.json`, maneja caching y ejecución paralela

## Notas

- Los `node_modules` están en la raíz ( workspaces de npm)
- Turbo se encarga de ejecutar comandos en paralelo y cachear resultados
- Cada proyecto tiene su propio `package.json` con scripts independientes

## comandos adicionales
-  para instalar una dependencia en un proyecto: `npm install <package> --workspace apps/api`
- ejecutar cada proyecto en una terminal separada: `npm run start:dev` en windows utilizando powershell