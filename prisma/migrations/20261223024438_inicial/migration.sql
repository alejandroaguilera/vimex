-- CreateEnum
CREATE TYPE "EstadoPedido" AS ENUM ('NUEVO', 'COTIZADO', 'PAGADO', 'ENVIADO', 'ENTREGADO', 'CANCELADO');

-- CreateTable
CREATE TABLE "Producto" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,
    "categoria" TEXT NOT NULL,
    "tamano" TEXT,
    "acabado" TEXT NOT NULL,
    "descripcion" TEXT NOT NULL,
    "usos" TEXT[],
    "colores" TEXT[],
    "imagenes" TEXT[],
    "forma" TEXT,
    "destacado" BOOLEAN NOT NULL DEFAULT false,
    "activo" BOOLEAN NOT NULL DEFAULT true,
    "orden" INTEGER NOT NULL DEFAULT 0,
    "creado" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "actualizado" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Producto_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Variante" (
    "id" TEXT NOT NULL,
    "clave" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,
    "diametroCm" DOUBLE PRECISION,
    "alturaCm" DOUBLE PRECISION,
    "piezasCaja" INTEGER,
    "precioCentavos" INTEGER,
    "volCentavos" INTEGER,
    "volDesdeCajas" INTEGER,
    "disponible" BOOLEAN NOT NULL DEFAULT true,
    "imagen" TEXT,
    "orden" INTEGER NOT NULL DEFAULT 0,
    "productoId" TEXT NOT NULL,

    CONSTRAINT "Variante_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Pedido" (
    "id" TEXT NOT NULL,
    "folio" SERIAL NOT NULL,
    "token" TEXT NOT NULL,
    "estado" "EstadoPedido" NOT NULL DEFAULT 'NUEVO',
    "nombre" TEXT NOT NULL,
    "negocio" TEXT,
    "telefono" TEXT NOT NULL,
    "correo" TEXT,
    "entrega" TEXT NOT NULL,
    "cp" TEXT,
    "estadoMx" TEXT,
    "ciudad" TEXT,
    "direccion" TEXT,
    "factura" BOOLEAN NOT NULL DEFAULT false,
    "rfc" TEXT,
    "notas" TEXT,
    "fleteCentavos" INTEGER,
    "ligaPago" TEXT,
    "guia" TEXT,
    "mensaje" TEXT,
    "creado" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "actualizado" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Pedido_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PedidoLinea" (
    "id" TEXT NOT NULL,
    "pedidoId" TEXT NOT NULL,
    "varianteId" TEXT,
    "descripcion" TEXT NOT NULL,
    "clave" TEXT NOT NULL,
    "color" TEXT,
    "cajas" INTEGER NOT NULL,
    "piezasCaja" INTEGER,
    "precioCentavos" INTEGER,
    "orden" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "PedidoLinea_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Ajuste" (
    "clave" TEXT NOT NULL,
    "valor" TEXT NOT NULL,

    CONSTRAINT "Ajuste_pkey" PRIMARY KEY ("clave")
);

-- CreateTable
CREATE TABLE "Imagen" (
    "id" TEXT NOT NULL,
    "datos" BYTEA NOT NULL,
    "creado" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Imagen_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Producto_slug_key" ON "Producto"("slug");

-- CreateIndex
CREATE INDEX "Producto_categoria_activo_idx" ON "Producto"("categoria", "activo");

-- CreateIndex
CREATE UNIQUE INDEX "Variante_clave_key" ON "Variante"("clave");

-- CreateIndex
CREATE INDEX "Variante_productoId_idx" ON "Variante"("productoId");

-- CreateIndex
CREATE UNIQUE INDEX "Pedido_folio_key" ON "Pedido"("folio");

-- CreateIndex
CREATE UNIQUE INDEX "Pedido_token_key" ON "Pedido"("token");

-- CreateIndex
CREATE INDEX "Pedido_estado_creado_idx" ON "Pedido"("estado", "creado");

-- CreateIndex
CREATE INDEX "PedidoLinea_pedidoId_idx" ON "PedidoLinea"("pedidoId");

-- AddForeignKey
ALTER TABLE "Variante" ADD CONSTRAINT "Variante_productoId_fkey" FOREIGN KEY ("productoId") REFERENCES "Producto"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PedidoLinea" ADD CONSTRAINT "PedidoLinea_pedidoId_fkey" FOREIGN KEY ("pedidoId") REFERENCES "Pedido"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PedidoLinea" ADD CONSTRAINT "PedidoLinea_varianteId_fkey" FOREIGN KEY ("varianteId") REFERENCES "Variante"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- Los folios empiezan en 1001
ALTER SEQUENCE "Pedido_folio_seq" RESTART WITH 1001;
