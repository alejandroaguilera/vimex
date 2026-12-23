# Tienda Vidriera Mexicana MG (Vimex)

Next.js + Prisma + Postgres. Catálogo por caja, pedido sin cuenta, cotización con flete y panel en `/admin`.

- `prisma/catalogo.mjs`: catálogo 2026 transcrito del PDF. La carga inicial solo crea lo que falta; después se edita en `/admin/productos`.
- Un producto sin precio se vende por cotización. Con precio, el subtotal se calcula solo.
- Pedido: Por cotizar → Cotizado (el cliente ve total y pago) → Pagado → Enviado → Entregado.
- `INDEXAR=si` abre el sitio a buscadores.

```bash
cp .env.example .env
npm install
npx prisma migrate dev && node --env-file=.env prisma/seed.mjs
npm run dev
npm test
```
