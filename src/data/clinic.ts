export const clinic = {
  dentist: 'Dra. Marina Almeida', role: 'Dentista Estética', clinic: 'Almeida Odontologia Estética',
  neighborhood: 'Moinhos de Vento — Porto Alegre, RS', phone: '5551999990000',
  displayPhone: '(51) 99999-0000', address: 'Rua Padre Chagas, 000 — Moinhos de Vento, Porto Alegre — RS',
  mapsUrl: 'https://maps.google.com/?q=Rua+Padre+Chagas+000+Porto+Alegre+RS', instagram: 'https://instagram.com/',
  whatsappMessage: 'Olá! Gostaria de saber mais sobre o clareamento dental e agendar uma avaliação.',
  images: {
    hero: './sorriso_hero.webp',
    treatment: 'https://imgs.search.brave.com/B02ff4ggbaQJQIpAiyFCotQZRtHECacj35cxdWm5i8g/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9iZW5h/dHRpb2RvbnRvbG9n/aWEuY29tLmJyL3dw/LWNvbnRlbnQvdXBs/b2Fkcy8yMDI1LzEw/L2NsYXJlYW1lbnRv/LWRlbnRhbC0yLnBu/Zw',
    dentist: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=1000&q=80',
    before: './before.jpg',
    after: './after.jpg'
  },
  services: ['Clareamento dental', 'Facetas estéticas', 'Lentes de contato dental', 'Restaurações estéticas', 'Avaliação do sorriso'],
  testimonials: [
    ['Carolina M.', 'Eu tinha insegurança com a cor dos meus dentes e evitava sorrir nas fotos. O resultado ficou muito mais natural do que eu imaginava.'],
    ['Renata S.', 'Tudo foi explicado com calma e cuidado. A clínica transmite uma tranquilidade que fez toda a diferença para mim.'],
    ['Bruno A.', 'Queria melhorar o sorriso sem mudar quem eu sou. Foi exatamente isso que encontrei: leveza, critério e um resultado discreto.']
  ]
};
export const whatsappUrl = `https://wa.me/${clinic.phone}?text=${encodeURIComponent(clinic.whatsappMessage)}`;
