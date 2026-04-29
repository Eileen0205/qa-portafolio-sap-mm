import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function generarReporte() {

  console.log('\x1b[36m%s\x1b[0m', '--- 📊 RESUMEN CUANTITATIVO PARA EL README ---');

  const total = await prisma.solicitud.count({ where: { tipo: 'SERVICIO' } });
  const porCantidad = await prisma.$queryRaw`
SELECT tipo, COUNT(*) as total FROM "Solicitud" WHERE CAST(cantidad as NUMERIC) < 200 AND "tipo" = 'SERVICIO' GROUP BY tipo
`;
  const porTipo = await prisma.$queryRaw`
SELECT tipo, COUNT(*) as total FROM "Solicitud" WHERE "tipo" = 'MATERIAL' GROUP BY tipo
`;

  console.log('Total de Solicitudes de Servicios Persistidas:', total);
  console.log('\nDistribución de Solicitud de Servicios con menos de 200 HRS:');
  console.table(porCantidad);
  console.log('\nDistribución de Solicitudes de Material:');
  console.table(porTipo);

}

generarReporte();





