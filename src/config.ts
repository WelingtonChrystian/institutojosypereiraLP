// Número com DDI e DDD, só dígitos. Ex.: '5511999999999'. Preencher antes de publicar.
export const WHATSAPP_NUMBER = '5511932608952'

export const WHATSAPP_MESSAGE = 'Olá! Vim pelo site do Instituto Josy Pereira e quero saber mais sobre o curso.'

export function whatsappLink(message = WHATSAPP_MESSAGE) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const INSTAGRAM_URL = 'https://www.instagram.com/eusoujosy_/'
export const YOUTUBE_URL = 'https://www.youtube.com/@josypereira-terapeutainteg7950'
