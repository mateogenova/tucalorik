import crypto from "node:crypto"

let tokenOAuth2 = ""
let expiraEnMs = 0

function codificarOAuth(texto) {
  return encodeURIComponent(String(texto)).replace(
    /[!'()*]/g,
    (c) => "%" + c.charCodeAt(0).toString(16).toUpperCase()
  )
}

function redondear1(valor) {
  return Math.round(Number(valor || 0) * 10) / 10
}

function parsearDescripcionFatSecret(descripcion) {
  const texto = typeof descripcion === "string" ? descripcion : ""
  const matchPorcion = texto.match(/^Per\s+(.+?)\s+-/i)
  const matchCal = texto.match(/Calories:\s*([\d.]+)\s*kcal/i)
  const matchGrasas = texto.match(/Fat:\s*([\d.]+)\s*g/i)
  const matchCarbos = texto.match(/Carbs:\s*([\d.]+)\s*g/i)
  const matchProt = texto.match(/Protein:\s*([\d.]+)\s*g/i)

  return {
    porcion: matchPorcion ? matchPorcion[1].trim() : "1 porción",
    calorias: matchCal ? Math.round(Number(matchCal[1])) : 0,
    carbohidratos: matchCarbos ? redondear1(matchCarbos[1]) : 0,
    proteinas: matchProt ? redondear1(matchProt[1]) : 0,
    grasas: matchGrasas ? redondear1(matchGrasas[1]) : 0
  }
}

function normalizarAlimentosFatSecret(datos) {
  const contenedor = datos && datos.foods ? datos.foods.food : null
  if (!contenedor) {
    return []
  }
  const lista = Array.isArray(contenedor) ? contenedor : [contenedor]

  return lista.map((item) => {
    const macros = parsearDescripcionFatSecret(item.food_description)
    const nombre = item.brand_name
      ? `${item.food_name} (${item.brand_name})`
      : item.food_name
    return {
      id: "fs_" + item.food_id,
      fatsecretId: String(item.food_id),
      origen: "fatsecret",
      nombre: nombre,
      porcion: macros.porcion,
      calorias: macros.calorias,
      carbohidratos: macros.carbohidratos,
      proteinas: macros.proteinas,
      grasas: macros.grasas,
      creador: null
    }
  })
}

function formatearServingFatSecret(s) {
  const desc = (s.serving_description || s.measurement_description || "1 porción").trim()
  const cantMetrica = Number(s.metric_serving_amount)
  const unidadMetrica = s.metric_serving_unit
  const yaTienePeso = /(\d+(?:[.,]\d+)?)\s*(g|ml|kg)\b/i.test(desc)

  let porcion = desc
  if (!yaTienePeso && (unidadMetrica === "g" || unidadMetrica === "ml") && !isNaN(cantMetrica) && cantMetrica > 0) {
    porcion = `${desc} (${redondear1(cantMetrica)}${unidadMetrica})`
  }

  return {
    servingId: String(s.serving_id || ""),
    porcion: porcion,
    calorias: Math.round(Number(s.calories || 0)),
    carbohidratos: redondear1(s.carbohydrate),
    proteinas: redondear1(s.protein),
    grasas: redondear1(s.fat)
  }
}

async function consultarConOAuth1(extraParams) {
  const consumerKey = process.env.FATSECRET_CONSUMER_KEY
  const consumerSecret = process.env.FATSECRET_CONSUMER_SECRET
  const baseUrl = "https://platform.fatsecret.com/rest/server.api"

  const params = {
    format: "json",
    oauth_consumer_key: consumerKey,
    oauth_nonce: crypto.randomBytes(16).toString("hex"),
    oauth_signature_method: "HMAC-SHA1",
    oauth_timestamp: String(Math.floor(Date.now() / 1000)),
    oauth_version: "1.0",
    ...extraParams
  }

  const paresOrdenados = Object.keys(params)
    .sort()
    .map((k) => `${codificarOAuth(k)}=${codificarOAuth(params[k])}`)
    .join("&")

  const baseSignature = `GET&${codificarOAuth(baseUrl)}&${codificarOAuth(paresOrdenados)}`
  const claveFirma = `${codificarOAuth(consumerSecret)}&`
  const firma = crypto.createHmac("sha1", claveFirma).update(baseSignature).digest("base64")

  const url = `${baseUrl}?${paresOrdenados}&oauth_signature=${codificarOAuth(firma)}`
  const respuesta = await fetch(url)
  const datos = await respuesta.json()

  if (!respuesta.ok || datos.error) {
    const detalle = datos.error ? datos.error.message : "Error al consultar FatSecret"
    throw new Error(detalle)
  }

  return datos
}

async function obtenerTokenOAuth2() {
  if (tokenOAuth2 && Date.now() < expiraEnMs - 30000) {
    return tokenOAuth2
  }

  const clientId = process.env.FATSECRET_CLIENT_ID
  const clientSecret = process.env.FATSECRET_CLIENT_SECRET
  const credenciales = Buffer.from(`${clientId}:${clientSecret}`).toString("base64")

  const respuesta = await fetch("https://oauth.fatsecret.com/connect/token", {
    method: "POST",
    headers: {
      Authorization: `Basic ${credenciales}`,
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body: new URLSearchParams({
      grant_type: "client_credentials",
      scope: "basic"
    })
  })

  const datos = await respuesta.json()
  if (!respuesta.ok || !datos.access_token) {
    throw new Error(datos.error_description || datos.error || "No se pudo autenticar en FatSecret")
  }

  tokenOAuth2 = datos.access_token
  expiraEnMs = Date.now() + Number(datos.expires_in || 3600) * 1000
  return tokenOAuth2
}

async function consultarConOAuth2(extraParams) {
  const token = await obtenerTokenOAuth2()
  const params = new URLSearchParams({
    format: "json",
    ...extraParams
  })

  const respuesta = await fetch(`https://platform.fatsecret.com/rest/server.api?${params.toString()}`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  })

  const datos = await respuesta.json()
  if (!respuesta.ok || datos.error) {
    const detalle = datos.error ? datos.error.message : "Error al consultar FatSecret"
    throw new Error(detalle)
  }

  return datos
}

async function llamarFatSecret(extraParams) {
  const tieneOAuth1 =
    Boolean(process.env.FATSECRET_CONSUMER_KEY) && Boolean(process.env.FATSECRET_CONSUMER_SECRET)
  const tieneOAuth2 =
    Boolean(process.env.FATSECRET_CLIENT_ID) && Boolean(process.env.FATSECRET_CLIENT_SECRET)

  if (!tieneOAuth1 && !tieneOAuth2) {
    throw new Error("Falta configurar las credenciales de FatSecret en el servidor")
  }

  return tieneOAuth1
    ? await consultarConOAuth1(extraParams)
    : await consultarConOAuth2(extraParams)
}

/**
 * Busca alimentos en FatSecret usando OAuth 1.0 (prioritario) o OAuth 2.0.
 */
export async function buscarEnFatSecret(query) {
  const texto = typeof query === "string" ? query.trim() : ""
  if (!texto) {
    return { alimentos: [], avisoApi: null }
  }

  try {
    const datos = await llamarFatSecret({
      method: "foods.search",
      search_expression: texto,
      max_results: "20"
    })
    return { alimentos: normalizarAlimentosFatSecret(datos), avisoApi: null }
  } catch (error) {
    console.log("Aviso FatSecret:", error.message)
    return {
      alimentos: [],
      avisoApi: error.message
    }
  }
}

/**
 * Obtiene las porciones reales (con peso metrico en gramos/ml) de un alimento de FatSecret.
 */
export async function obtenerPorcionesFatSecret(foodId) {
  const datos = await llamarFatSecret({
    method: "food.get.v2",
    food_id: String(foodId)
  })
  const crudo = datos && datos.food && datos.food.servings ? datos.food.servings.serving : null
  if (!crudo) {
    return []
  }
  const lista = Array.isArray(crudo) ? crudo : [crudo]
  return lista.map(formatearServingFatSecret)
}
