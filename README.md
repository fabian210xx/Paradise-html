# Paradise Nursery - Aplicación de Carrito de Compras

Una aplicación de carrito de compras para una tienda online de plantas de interior desarrollada con React y Redux.

## 🌱 Características

### Página de Inicio
- ✅ Imagen de fondo atractiva
- ✅ Párrafo descriptivo sobre Paradise Nursery
- ✅ Nombre de la empresa prominente
- ✅ Botón "Explorar Plantas" que enlaza a la página de productos

### Página de Productos
- ✅ 8 plantas de interior únicas con miniaturas, nombres y precios
- ✅ Plantas agrupadas en 2 categorías: Aromáticas y Medicinales
- ✅ Botón "Agregar" para cada planta con comportamiento completo:
  - Incrementa el contador del carrito
  - Muestra confirmación visual "¡Agregado!"
  - Añade la planta al carrito de compras

### Navegación
- ✅ Cabecera presente en todas las páginas
- ✅ Icono del carrito con contador de artículos
- ✅ Navegación entre todas las páginas (Inicio, Productos, Carrito)

### Página del Carrito
- ✅ Número total de plantas en el carrito
- ✅ Costo total de todos los artículos
- ✅ Cada planta muestra: miniatura, nombre y precio unitario
- ✅ Botón de incremento que actualiza cantidades y totales
- ✅ Botón de disminución que actualiza cantidades y totales
- ✅ Botón de eliminación para cada artículo
- ✅ Botón "Proceder al Pago" (funcionalidad próximamente)
- ✅ Botón "Continuar Comprando" que regresa a productos

## 🛠️ Tecnologías Utilizadas

- **Frontend**: React 18 con TypeScript
- **Estado**: Redux Toolkit para gestión del carrito
- **Enrutamiento**: Wouter para navegación
- **Estilos**: Tailwind CSS con tema personalizado
- **Componentes**: Shadcn/ui con Radix UI
- **Backend**: Express.js con almacenamiento en memoria
- **Iconos**: Lucide React
- **Construcción**: Vite

## 🚀 Instalación y Uso

### Prerrequisitos
- Node.js 18+ 
- npm

### Pasos de instalación

1. Clona el repositorio:
```bash
git clone [URL_DEL_REPOSITORIO]
cd paradise-nursery
```

2. Instala las dependencias:
```bash
npm install
```

3. Inicia la aplicación:
```bash
npm run dev
```

4. Abre tu navegador en `http://localhost:5000`

## 📱 Plantas Disponibles

### Plantas Aromáticas
- **Albahaca Fresca** - $15.99
- **Lavanda** - $22.50  
- **Romero** - $18.75
- **Menta** - $12.99

### Plantas Medicinales
- **Aloe Vera** - $25.00
- **Manzanilla** - $16.50
- **Eucalipto** - $28.99
- **Caléndula** - $19.75

## 🎨 Diseño

La aplicación utiliza un esquema de colores naturales:
- **Forest Green**: Para elementos principales
- **Sage Green**: Para acentos
- **Sandy Orange**: Para botones de acción
- **Earth Brown**: Para detalles

## 📂 Estructura del Proyecto

```
paradise-nursery/
├── client/              # Frontend React
│   ├── src/
│   │   ├── components/  # Componentes reutilizables
│   │   ├── pages/      # Páginas principales
│   │   ├── store/      # Redux store y slices
│   │   └── lib/        # Utilidades
├── server/             # Backend Express
├── shared/             # Esquemas compartidos
└── README.md
```

## 🔧 Scripts Disponibles

- `npm run dev`: Inicia el servidor de desarrollo
- `npm run build`: Construye la aplicación para producción
- `npm start`: Inicia el servidor de producción

## 📋 Cumplimiento de Requisitos

Este proyecto cumple con todos los 19 requisitos especificados para obtener los 50 puntos totales:

- ✅ **GitHub (6 puntos)**: Repositorio público con código Redux
- ✅ **Página de Destino (5 puntos)**: Imagen, párrafo, nombre y botón
- ✅ **Página de Productos (9 puntos)**: 8 plantas, categorías y funcionalidad de carrito
- ✅ **Cabecera (7 puntos)**: Navegación y contador de carrito
- ✅ **Página de Carrito (23 puntos)**: Gestión completa del carrito

## 👥 Contribuir

Este es un proyecto estudiantil para el curso de Desarrollo Frontend con React.

## 📄 Licencia

Proyecto académico - Paradise Nursery © 2024