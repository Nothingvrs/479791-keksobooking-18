'use strict';

// Мок-данные объявлений: учебный сервер js.dump.academy больше не работает.
(function () {
  var PHOTOS = [
    'http://o0.github.io/assets/images/tokyo/hotel1.jpg',
    'http://o0.github.io/assets/images/tokyo/hotel2.jpg',
    'http://o0.github.io/assets/images/tokyo/hotel3.jpg'
  ];

  var ADS = [
    {
      author: {avatar: 'img/avatars/user01.png'},
      offer: {
        title: 'Уютная квартира в центре',
        address: 'ул. Токио, 10',
        price: 1500,
        type: 'flat',
        rooms: 2,
        guests: 4,
        checkin: '14:00',
        checkout: '12:00',
        features: ['wifi', 'dishwasher', 'parking', 'washer'],
        description: 'Светлая квартира рядом с парком. Есть всё необходимое для отдыха.',
        photos: PHOTOS
      },
      location: {x: 300, y: 200}
    },
    {
      author: {avatar: 'img/avatars/user02.png'},
      offer: {
        title: 'Бунгало у воды',
        address: 'набережная, 2',
        price: 900,
        type: 'bungalo',
        rooms: 1,
        guests: 2,
        checkin: '12:00',
        checkout: '10:00',
        features: ['wifi', 'conditioner'],
        description: 'Компактное бунгало с террасой и видом на воду.',
        photos: [PHOTOS[2]]
      },
      location: {x: 520, y: 310}
    },
    {
      author: {avatar: 'img/avatars/user03.png'},
      offer: {
        title: 'Просторный дом с садом',
        address: 'ул. Сакуры, 7',
        price: 3200,
        type: 'house',
        rooms: 4,
        guests: 8,
        checkin: '16:00',
        checkout: '12:00',
        features: ['wifi', 'parking', 'washer', 'elevator'],
        description: 'Отдельный дом с садом и парковкой. Подойдёт для большой компании.',
        photos: [PHOTOS[0], PHOTOS[1]]
      },
      location: {x: 780, y: 240}
    },
    {
      author: {avatar: 'img/avatars/user04.png'},
      offer: {
        title: 'Дворец с видом на горы',
        address: 'горный переулок, 1',
        price: 9500,
        type: 'palace',
        rooms: 6,
        guests: 12,
        checkin: '13:00',
        checkout: '12:00',
        features: ['wifi', 'dishwasher', 'parking', 'washer', 'elevator', 'conditioner'],
        description: 'Просторные апартаменты с панорамными окнами и обслуживанием.',
        photos: PHOTOS
      },
      location: {x: 180, y: 420}
    },
    {
      author: {avatar: 'img/avatars/user05.png'},
      offer: {
        title: 'Квартира рядом с вокзалом',
        address: 'вокзальная площадь, 3',
        price: 1100,
        type: 'flat',
        rooms: 1,
        guests: 2,
        checkin: '10:00',
        checkout: '09:00',
        features: ['wifi', 'parking'],
        description: 'Удобный вариант для короткой поездки: пять минут до транспорта.',
        photos: [PHOTOS[1]]
      },
      location: {x: 640, y: 470}
    },
    {
      author: {avatar: 'img/avatars/user06.png'},
      offer: {
        title: 'Домик в старом квартале',
        address: 'ул. Фонарей, 15',
        price: 1800,
        type: 'house',
        rooms: 3,
        guests: 5,
        checkin: '15:00',
        checkout: '11:00',
        features: ['wifi', 'dishwasher', 'washer'],
        description: 'Тихий квартал, кафе и сувенирные лавки в двух шагах.',
        photos: [PHOTOS[2], PHOTOS[0]]
      },
      location: {x: 900, y: 380}
    },
    {
      author: {avatar: 'img/avatars/user07.png'},
      offer: {
        title: 'Мини-отель «Сакура»',
        address: 'пр. Мира, 21',
        price: 2400,
        type: 'flat',
        rooms: 2,
        guests: 3,
        checkin: '14:00',
        checkout: '12:00',
        features: ['wifi', 'elevator', 'conditioner'],
        description: 'Номера с завтраком и уборкой. До центра — десять минут пешком.',
        photos: [PHOTOS[0]]
      },
      location: {x: 420, y: 520}
    },
    {
      author: {avatar: 'img/avatars/user08.png'},
      offer: {
        title: 'Бунгало для двоих',
        address: 'ул. Сосен, 4',
        price: 800,
        type: 'bungalo',
        rooms: 1,
        guests: 2,
        checkin: '12:00',
        checkout: '12:00',
        features: ['parking', 'conditioner'],
        description: 'Уединённое место для пары: мангальная зона и гамак.',
        photos: [PHOTOS[1], PHOTOS[2]]
      },
      location: {x: 250, y: 560}
    }
  ];

  window.data = {ADS: ADS};
})();
