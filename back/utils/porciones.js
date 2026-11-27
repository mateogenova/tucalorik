export const MODOS_CANTIDAD = ["porciones", "gramos"]

function redondear1(valor) {
  return Math.round(valor * 10) / 10
}

/**
 * Extrae o convierte a gramos el peso indicado en una porcion (g, ml, kg, fl oz, oz, lb).
 */
export function extraerGramosBase(porcionTexto) {
  if (typeof porcionTexto !== "string") {
    return null
  }
  const patrones = [
    { regex: /(\d+(?:[.,]\d+)?)\s*g\b/i, factor: 1 },
    { regex: /(\d+(?:[.,]\d+)?)\s*ml\b/i, factor: 1 },
    { regex: /(\d+(?:[.,]\d+)?)\s*kg\b/i, factor: 1000 },
    { regex: /(\d+(?:[.,]\d+)?)\s*fl\s*oz\b/i, factor: 29.5735 },
    { regex: /(\d+(?:[.,]\d+)?)\s*oz\b/i, factor: 28.3495 },
    { regex: /(\d+(?:[.,]\d+)?)\s*lb\b/i, factor: 453.592 }
  ]

  for (const { regex, factor } of patrones) {
    const match = porcionTexto.match(regex)
    if (match) {
      const num = Number(match[1].replace(",", "."))
      if (!isNaN(num) && num > 0) {
        return Math.round(num * factor * 10) / 10
      }
    }
  }
  return null
}

/**
 * Calcula las calorias, macros y etiqueta de porcion segun cantidad y modo (porciones o gramos).
 */
export function calcularConsumoEscalado(base, modoCantidad, cantidad) {
  const gramosBase = extraerGramosBase(base.basePorcion)
  let factor = cantidad
  let porcionTexto = base.basePorcion

  if (modoCantidad === "gramos") {
    if (!gramosBase) {
      return null
    }
    factor = cantidad / gramosBase
    porcionTexto = `${redondear1(cantidad)}g`
  } else if (cantidad !== 1) {
    const cantTexto = redondear1(cantidad)
    porcionTexto = gramosBase
      ? `${cantTexto} × ${base.basePorcion} (${redondear1(cantidad * gramosBase)}g)`
      : `${cantTexto} × ${base.basePorcion}`
  }

  return {
    porcion: porcionTexto,
    calorias: Math.round(base.baseCalorias * factor),
    carbohidratos: redondear1(base.baseCarbohidratos * factor),
    proteinas: redondear1(base.baseProteinas * factor),
    grasas: redondear1(base.baseGrasas * factor)
  }
}
