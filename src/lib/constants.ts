export const COLORS = {
  bg: '#EEEDE8',
  dark: '#2E1700',
  pinkBorder: '#E5B3B6',
  burgundy: '#7B1C1C',
  cream: '#F5F0E8',
} as const

export const WEDDING = {
  groom: 'Денис',
  bride: 'Настя',
  date: '26.01.27',
  fullDate: '26 января 2027',
  time: '15:00',
  address: 'г. Минск, ул. Якуба Коласа 7',
  mapUrl: 'https://www.openstreetmap.org/search?query=%D0%9C%D0%B8%D0%BD%D1%81%D0%BA%2C+%D1%83%D0%BB.+%D0%AF%D0%BA%D1%83%D0%B1%D0%B0+%D0%9A%D0%BE%D0%BB%D0%B0%D1%81%D0%B0+7',
} as const

export const PROGRAM_ITEMS = [
  { time: '15:00', label: 'Сбор гостей и приветственный коктейль' },
  { time: '15:30', label: 'Торжественная регистрация' },
  { time: '17:00', label: 'Поздравления и первый танец' },
  { time: '18:00', label: 'Праздничный ужин' },
  { time: '19:30', label: 'Конкурсы и развлечения' },
  { time: '20:00', label: 'Танцевальная программа' },
  { time: '21:30', label: 'Торт и десерты' },
  { time: '22:00', label: 'Завершение вечера' },
] as const
