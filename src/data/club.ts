// Klinkvuist is a fictional boxing club. Classes, times and prices are invented.

export interface BoxingClass {
  id: string
  name: string
  level: string
  minutes: number
  about: string
  image: string
  color: string
}

export interface Session {
  day: Day
  time: string
  classId: string
}

export const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const
export type Day = (typeof days)[number]

export const classes: BoxingClass[] = [
  { id: 'basics', name: 'Boxing basics', level: 'Beginner', minutes: 60, image: 'np-wraps.jpg', color: '#c9ff3a',
    about: 'Stance, guard, footwork and the jab. Built for your first ten sessions in the gym.' },
  { id: 'bag', name: 'Bag work', level: 'All levels', minutes: 45, image: 'np-bag.jpg', color: '#ff5a36',
    about: 'Rounds on the heavy bag. Three minutes on, one minute off, until the bell says stop.' },
  { id: 'conditioning', name: 'Conditioning', level: 'All levels', minutes: 45, image: 'np-rope.jpg', color: '#5ad1ff',
    about: 'Skipping, sprints and core work. The engine behind every round.' },
  { id: 'sparring', name: 'Technical sparring', level: 'Advanced', minutes: 60, image: 'np-ring.jpg', color: '#ffd23a',
    about: 'Controlled sparring in the ring with a coach watching every exchange. Headgear required.' },
  { id: 'open', name: 'Open gym', level: 'Members', minutes: 90, image: 'np-gloves.jpg', color: '#ff8ad8',
    about: 'No class and no coach. Just the bags, the ring and your own plan.' },
]

export const timetable: Session[] = [
  { day: 'Mon', time: '07:00', classId: 'conditioning' },
  { day: 'Mon', time: '18:30', classId: 'basics' },
  { day: 'Mon', time: '20:00', classId: 'bag' },
  { day: 'Tue', time: '18:30', classId: 'sparring' },
  { day: 'Tue', time: '20:00', classId: 'open' },
  { day: 'Wed', time: '07:00', classId: 'conditioning' },
  { day: 'Wed', time: '18:30', classId: 'basics' },
  { day: 'Wed', time: '20:00', classId: 'bag' },
  { day: 'Thu', time: '18:30', classId: 'sparring' },
  { day: 'Thu', time: '20:00', classId: 'conditioning' },
  { day: 'Fri', time: '18:00', classId: 'bag' },
  { day: 'Fri', time: '19:30', classId: 'open' },
  { day: 'Sat', time: '10:00', classId: 'basics' },
  { day: 'Sat', time: '11:30', classId: 'sparring' },
]

export const plans = [
  { name: 'Trial week', price: '€0', note: 'Every class for seven days' },
  { name: 'Ten class card', price: '€95', note: 'Valid for three months' },
  { name: 'Unlimited', price: '€59', note: 'Per month, every class and open gym' },
]

export const repo = 'https://github.com/tygovansteenpaal/klinkvuist-boxing'
export const image = (file: string) => `${import.meta.env.BASE_URL}images/${file}`
