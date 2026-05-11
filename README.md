# GTR Suplementos — Pack Arbitrage Model

Dropshipping de suplementos premium por packs de 10 unidades. Sin inventario, sin depósito, sin burocracia aduanera. El cliente compra el kit, el proveedor despacha desde origen.

## Estructura del proyecto

```
GalaScript/
├── index.html                  # Landing page / funnel principal
├── css/
│   └── styles.css              # Estética dark premium
├── js/
│   └── app.js                  # Carrito con mínimo de pack enforced
└── shopify/
    └── minimum-quantity.liquid # Snippet Liquid para Shopify
```

## El modelo

| Componente | Detalle |
|---|---|
| Unidad mínima | 1 kit = 10 frascos |
| Logística | Dropshipping directo desde CJ Dropshipping / Zendrop |
| Mercados | España · México · Argentina · EE.UU. |
| Ticket promedio | USD 79 – 149 por kit |
| Rol del operador | Recaudación de comisión / margen. Sin tocar el producto |

## Productos

| Kit | Producto | Precio kit (×10) | Precio/unidad |
|---|---|---|---|
| GTR Detox | Espirulina Azul 60 caps | USD 89 | USD 8.90 |
| GTR Energía | Matcha Ceremonial A+ | USD 79 | USD 7.90 |
| GTR Longevidad | NAD+ / NMN 500mg | USD 149 | USD 14.90 |

## Proveedores recomendados (CJ Dropshipping)

### 1. CJ Dropshipping — Blue Spirulina
- Buscar: `"Blue Spirulina capsules 500mg" Top Seller`
- Filtro: almacenes USA/ES disponibles, envío AliExpress Standard
- Negociar lote de 10+ unidades para precio de bulto
- URL: cjdropshipping.com → Products → Health & Beauty

### 2. AliExpress via DSers — Matcha Ceremonial
- Buscar: `"matcha powder ceremonial grade A" AliExpress Selection`
- Filtrar: `Top Brand`, `Selection Standard Shipping` (rápido)
- Contactar al vendedor por chat y pedir precio especial para órdenes de 10+

### 3. AppScenic — NAD+ / NMN
- Plataforma pro con proveedores en EE.UU. y Europa
- Buscar: `NMN 500mg supplement`
- Ventaja: packaging premium, entrega 3-5 días dentro de EE.UU./EU
- URL: appscenic.com

## Configuración Shopify — mínimo de compra

El snippet `shopify/minimum-quantity.liquid` hace tres cosas:

1. **Input HTML** con `min="10" step="10"` → el browser bloquea cantidades menores
2. **Validación JS** en el submit del form → corrección automática al múltiplo de 10
3. **Fetch interceptor** → bloquea llamadas AJAX `/cart/add` con qty < 10

### Cómo instalarlo

```liquid
{% comment %} En product-template.liquid o main-product.liquid, reemplazá el input de qty: {% endcomment %}
{% render 'minimum-quantity', min_qty: 10 %}
```

Para enforcement server-side (imposible de bypassear desde el browser), usar **Shopify Functions** → Cart and Checkout Validation. Ver [documentación oficial](https://shopify.dev/docs/apps/build/purchase-options/cart-and-checkout/validation).

## Funnel de conversión

El ángulo que convierte "¿por qué 10 frascos?" en una decisión obvia:

1. **Tratamiento Completo**: "Un frasco no te cambia la vida. Tres meses sí." → empaquetarlo como protocolo de 90 días elimina la objeción de cantidad.
2. **Precio Mayorista para Consumidor Final**: mostrar el precio por unidad junto al precio retail de Amazon. El cerebro hace el cálculo solo.
3. **Compartilo o revendelo**: quitar el miedo a la cantidad. 10 frascos entre 3 personas = ~3 frascos cada una, al precio de uno.
4. **Escasez real**: stock limitado por lote. Verdad en dropshipping: si el proveedor agota stock, vos también.

## Desarrollo

```bash
# Abrir localmente
open index.html

# O con servidor simple
python3 -m http.server 8080
```

No hay dependencias de build. HTML/CSS/JS vanilla puro.
