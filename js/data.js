/* EDITA ESTE ARCHIVO PARA ACTUALIZAR TU SITIO. No necesitas modificar app.js. */
window.RESTAURANT = {
  name: 'El Sazón de la Kushi',
  whatsapp: '529618520667', // Ejemplo: 529611234567 (código de país + número, sin + ni espacios)
  phone: '529618520667',
  address: 'Col. Potinaspak, Tuxtla Gutiérrez, Chiapas',
  mapsUrl: 'https://maps.app.goo.gl/PynxSseyugJLqpQ98', // Pega aquí el enlace para llegar en Google Maps
  hours: '04:00PM - 11:00 PM',
  socials: [
    { name: 'Instagram', url: 'https://www.instagram.com/cocoarely?evlk=dTllMngwMTEzaW9w' },
    { name: 'Facebook', url: 'https://www.facebook.com/share/p/1F11PT2kTG/' },
    { name: 'TikTok', url: 'https://www.tiktok.com/@cocoarely7?_r=1&_t=ZS-9CUUSaeGTsA' }
  ],
  menus: {
    cenas: {
      title: 'Cenas que se antojan.',
      description: 'Clásicos llenos de sabor, preparados para convertir cualquier noche en una buena ocasión.',
      label: 'PARA DISFRUTAR SIN PRISA',
      dishes: [
        { name: 'Hamburguesa', price: 80, description: 'Vegetales, carne, queso amarillo, tocino, piña y jamón. Acompañada de papas a la francesa.', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85', favorite: true, tag: 'La consentida' },
        { name: 'Alitas y boneless', price: 110, description: '9 piezas. BBQ, Buffalo Hot, Honey Mustard, Lemon Pepper o Mango Habanero.', image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=900&q=85', favorite: true, tag: 'Muy solicitadas' },
        { name: 'Tacos', price: 18, description: 'Bistec, al pastor, cochito o chorizo.', image: 'https://images.unsplash.com/photo-1551508475-7b3b6f7c5c5b?auto=format&fit=crop&w=900&q=85' },
        { name: 'Quesadillas', price: 55, description: '3 piezas por orden. Tortilla de maíz o harina. Bistec, al pastor, cochito, jamón, champiñones o chorizo.', image: 'https://images.unsplash.com/photo-1618040996337-56904b7850b9?auto=format&fit=crop&w=900&q=85' },
        { name: 'Orden de papas', price: 60, description: 'Papas a la francesa, doraditas y perfectas para compartir.', image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=85' },
        { name: 'Pechuga de pollo empanizada', price: 55, description: 'Incluye 2 guarniciones a elegir: arroz, ensalada, papas o frijol.', image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=900&q=85' },
        { name: 'Carne asada', price: 75, description: 'Incluye 2 guarniciones a elegir: arroz, ensalada, papas o frijol.', image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=85', favorite: true, tag: 'Favorito' },
        { name: 'Costilla', price: 95, description: 'Incluye 2 guarniciones a elegir: arroz, ensalada, papas o frijol.', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=85', favorite: true, tag: 'De los más pedidos' },
        { name: 'Quesillo', price: 70, description: 'Una opción sencilla y llena de sabor.', image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=900&q=85' }
      ]
    },
    mariscos: {
      title: 'Del mar a tu mesa.',
      description: 'Sabores frescos y llenos de personalidad para quienes disfrutan cada bocado del mar.',
      label: 'FRESCURA QUE SE DISFRUTA',
      dishes: [
        { name: 'Camarón al mojo de ajo o empanizado', price: 100, description: 'Acompañado de 2 guarniciones a elegir: arroz, ensalada, papas o frijol.', image: 'https://images.unsplash.com/photo-1625944525533-473f1a3d54e7?auto=format&fit=crop&w=900&q=85', favorite: true, tag: 'Muy solicitado' },
        { name: 'Aguachile', price: 95, description: 'Elige tu estilo favorito: verde, rojo o negro.', image: 'https://images.unsplash.com/photo-1625938145744-e380515399bf?auto=format&fit=crop&w=900&q=85', favorite: true, tag: 'Favorito de la casa' },
        { name: 'Ensalada de pulpa de camarón', price: 90, description: 'Ensalada preparada con pulpa de camarón.', image: 'https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=900&q=85' },
        { name: 'Ensalada de camarón seco', price: 90, description: 'Una opción con el sabor característico del camarón seco.', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85' },
        { name: 'Ensalada de carne tártara', price: 85, description: 'Preparación de la casa.', image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85' },
        { name: 'Ensalada de carraca', price: 85, description: 'Una alternativa del menú de mariscos.', image: 'https://images.unsplash.com/photo-1512852939750-1305098529bf?auto=format&fit=crop&w=900&q=85' },
        { name: 'Cóctel de camarón', price: 110, description: 'Camarón servido al estilo cóctel.', image: 'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&w=900&q=85', favorite: true, tag: 'De los más pedidos' },
        { name: 'Caldo de camarón', price: 90, description: 'Una opción calientita y llena de sabor.', image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=900&q=85' },
        { name: 'Filete de pescado', price: 100, description: 'Preparado para disfrutar con tus guarniciones favoritas.', image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=900&q=85' },
        { name: 'Quesillo y camarón', price: 80, description: 'Una combinación de quesillo y camarón.', image: 'https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=900&q=85' },
        { name: 'Macabil', price: 90, description: 'Especialidad incluida en nuestro menú de mariscos.', image: 'https://images.unsplash.com/photo-1535399831218-d5bd36d1a6b3?auto=format&fit=crop&w=900&q=85' },
        { name: 'Ceviche de camarón o pescado', price: 90, description: 'Elige camarón o pescado.', image: 'https://images.unsplash.com/photo-1515003197210-e0cd7184f8b5?auto=format&fit=crop&w=900&q=85' }
      ]
    }
  },
  /* Sustituye estos ejemplos por opiniones reales antes de publicar. */
  testimonials: [
    { name: 'Sofía Lagunes', quote: 'Me encanta su comida, siempre que regreso a Chiapas pido sus hamburguesas.', rating: 5, label: 'Opinión de ejemplo' },
    { name: 'Antony Rodriguez', quote: 'Excelente comida, excelentes precios, riquisimo todo super recomendable', rating: 5, label: 'Opinión de ejemplo' },
    { name: 'Cintia Martinez', quote: 'Comida super sabrosa, precios accesibles, les recomiendo pedir los aguachiles.', rating: 5, label: 'Opinión de ejemplo' }
  ],
  /* Cambia las imágenes por tus fotos. Para videos agrega { type:'video', src:'assets/videos/mi-video.mp4', poster:'assets/images/portada.jpg' }. */
  gallery: [
    { type: 'image', src: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1000&q=85', alt: 'Parrillada y platillos para compartir', title: 'Momentos para compartir' },
    { type: 'image', src: 'https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=1000&q=85', alt: 'Platillo fresco', title: 'Sabor que se antoja' },
    { type: 'image', src: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1000&q=85', alt: 'Comida preparada', title: 'Hecho con cariño' }
  ]
};
