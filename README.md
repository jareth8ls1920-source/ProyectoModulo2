# 🛍️ Explorador de Productos — Proyecto Módulo 2

Aplicación móvil construida con **NativeScript + Angular** (Angular 20 standalone,
NativeScript 9). Muestra un catálogo de productos con búsqueda, navegación a una
vista de detalle, actualización por *pull to refresh*, diálogos, gestos y
animaciones.

---

## 🚀 Cómo ejecutar

Requisitos: [Node.js](https://nodejs.org) y el
[entorno de NativeScript](https://docs.nativescript.org/setup/) para Android.

```bash
npm install          # instala dependencias
ns run android       # compila y ejecuta en un dispositivo/emulador Android
# ns run ios         # (en macOS) para iOS
```

> Comprobar el entorno: `ns doctor android`

---

## ✅ Mapa de requisitos → dónde está implementado

| # | Requisito | Archivo(s) | Detalle |
|---|-----------|-----------|---------|
| 1 | **Página de búsqueda con `ListView` + plantilla anidada con `FlexboxLayout`** | [`products.component.html`](src/app/products/products.component.html) | El `<ListView>` usa un `<ng-template>` con un `<FlexboxLayout>` (fila) que contiene otro `<FlexboxLayout>` anidado (columna de info). |
| 2 | **Navegación listado → detalle con `RouterExtensions.navigate`** | [`products.component.ts`](src/app/products/products.component.ts) (`onItemTap`) · [`app.routes.ts`](src/app/app.routes.ts) | Al hacer *tap* en un ítem se llama `router.navigate(['/product', id])`. |
| 3 | **`pull to refresh` (plugin) que agrega elementos nuevos aleatorios** | [`products.component.html`](src/app/products/products.component.html) · [`products.component.ts`](src/app/products/products.component.ts) (`onPullRefresh`) | Plugin `@nativescript-community/ui-pulltorefresh`. Genera 2 productos aleatorios desde el servicio. |
| 4 | **Diálogo tipo `action` que modifica un atributo del objeto** | [`products.component.ts`](src/app/products/products.component.ts) (`changeCategory`) | El botón 🏷️ abre un `action()` para elegir categoría; modifica `product.category`. |
| 5 | **`toast` de notificación** | [`products.component.ts`](src/app/products/products.component.ts) (`showToast`) | Plugin `@triniwiz/nativescript-toasty`. Se usa al refrescar, cambiar categoría y marcar favoritos. |
| 6 | **Two-way binding `[()]`** | [`products.component.html`](src/app/products/products.component.html) | `[(ngModel)]="searchTerm"` en el campo de búsqueda. |
| 7 | **Validador personalizado (directiva Angular)** | [`search-validator.directive.ts`](src/app/directives/search-validator.directive.ts) | Directiva `appSearchTerm`: longitud mínima (≥3) y sin símbolos especiales. |
| 8 | **Gesto (double tap / long press)** | [`products.component.html`](src/app/products/products.component.html) · [`product-detail.component.html`](src/app/product-detail/product-detail.component.html) | `(doubleTap)` en el avatar del listado y `(longPress)` en la imagen del detalle (marcar favorito). |
| 9 | **Animación en un ícono/botón** | [`products.component.ts`](src/app/products/products.component.ts) (`manualRefresh`, `onAvatarDoubleTap`) | El ícono ⟳ gira 360°; el avatar escala al marcar favorito; el detalle anima opacidad. |
| 10 | **Splash screen personalizado (Android)** | [`splash_screen.xml`](App_Resources/Android/src/main/res/drawable-nodpi/splash_screen.xml) · [`colors.xml`](App_Resources/Android/src/main/res/values/colors.xml) | Fondo de color de marca (morado `#6C5CE7`) con logo centrado. |

---

## 🧭 Estructura del proyecto

```
src/
├─ main.ts                      # bootstrap + registro del elemento PullToRefresh
├─ app/
│  ├─ app.routes.ts             # rutas: /products  y  /product/:id
│  ├─ app.component.*           # shell con page-router-outlet
│  ├─ models/product.model.ts   # modelo Product + categorías
│  ├─ services/product.service.ts  # datos en memoria + generación aleatoria
│  ├─ directives/search-validator.directive.ts  # validador personalizado
│  ├─ products/                 # listado + búsqueda (pantalla principal)
│  └─ product-detail/           # vista de detalle
└─ App_Resources/Android/...    # recursos nativos (splash, iconos, manifest)
```

## 🎯 Cómo probar cada función en la app

1. **Buscar:** escribe en el campo superior (filtra en vivo). Escribe 1–2 letras o
   un símbolo (`@`, `#`) para ver los mensajes del **validador**.
2. **Pull to refresh:** desliza la lista hacia abajo → aparecen productos nuevos +
   *toast*.
3. **Ícono animado:** toca el ícono ⟳ → gira y agrega un producto.
4. **Cambiar categoría:** toca 🏷️ en una tarjeta → diálogo *action* → *toast*.
5. **Favorito (gesto):** **doble tap** sobre el avatar → animación + *toast*.
6. **Detalle (navegación):** toca una tarjeta → vista de detalle. Ahí, **mantén
   presionada** la imagen (long press) para marcar favorito.

---

## 🛠️ Tecnologías

- NativeScript 9 · Angular 20 (componentes *standalone*, *zoneless* + *signals*)
- `@nativescript-community/ui-pulltorefresh`
- `@triniwiz/nativescript-toasty`
