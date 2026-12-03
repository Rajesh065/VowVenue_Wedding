import type { EventItem, Guest, Vendor, Expense } from './types'

export const initialEvents: EventItem[] = [
  { id: 1, name: 'Aarav & Ananya', date: '2026-12-18', venue: 'The Grand Orchid, Hyderabad', type: 'Wedding', guests: 280, budget: 1800000, accent: 'rose' },
  { id: 2, name: 'Meera’s 25th', date: '2027-01-09', venue: 'Olive Garden, Bengaluru', type: 'Birthday', guests: 85, budget: 350000, accent: 'sage' },
  { id: 3, name: 'The Sharma Reception', date: '2027-02-14', venue: 'Lakeview Palace, Vijayawada', type: 'Reception', guests: 420, budget: 2400000, accent: 'gold' }
]
export const initialGuests: Guest[] = [
  { id: 1, name: 'Priya Sharma', email: 'priya@example.com', group: 'Family', status: 'Confirmed' },
  { id: 2, name: 'Rahul Verma', email: 'rahul@example.com', group: 'Friends', status: 'Pending' },
  { id: 3, name: 'Sneha Reddy', email: 'sneha@example.com', group: 'Family', status: 'Confirmed' },
  { id: 4, name: 'Karan Mehta', email: 'karan@example.com', group: 'Colleagues', status: 'Declined' },
  { id: 5, name: 'Divya Nair', email: 'divya@example.com', group: 'Friends', status: 'Confirmed' },
  { id: 6, name: 'Arjun Rao', email: 'arjun@example.com', group: 'Family', status: 'Pending' }
]
export const initialVendors: Vendor[] = [
  { id: 1, name: 'Petals & Pine Studio', category: 'Decor', location: 'Hyderabad', price: 185000, rating: 4.9, booked: true, initials: 'PP' },
  { id: 2, name: 'The Candid Frame', category: 'Photography', location: 'Hyderabad', price: 125000, rating: 4.8, booked: false, initials: 'CF' },
  { id: 3, name: 'Saffron Table Co.', category: 'Catering', location: 'Secunderabad', price: 240000, rating: 4.7, booked: false, initials: 'ST' },
  { id: 4, name: 'DJ Moonlight', category: 'Music', location: 'Hyderabad', price: 65000, rating: 4.6, booked: true, initials: 'DM' },
  { id: 5, name: 'Blush Bridal Atelier', category: 'Beauty', location: 'Bengaluru', price: 48000, rating: 4.9, booked: false, initials: 'BA' },
  { id: 6, name: 'EverAfter Films', category: 'Photography', location: 'Vijayawada', price: 98000, rating: 4.8, booked: false, initials: 'EF' }
]
export const initialExpenses: Expense[] = [
  { id: 1, title: 'Venue advance', category: 'Venue', amount: 300000, paid: true },
  { id: 2, title: 'Floral & stage decor', category: 'Decor', amount: 185000, paid: true },
  { id: 3, title: 'Photography package', category: 'Photography', amount: 125000, paid: false },
  { id: 4, title: 'Catering – first instalment', category: 'Food', amount: 120000, paid: true },
  { id: 5, title: 'Music & entertainment', category: 'Entertainment', amount: 65000, paid: false }
]
export const initialTasks = [
  { id: 1, title: 'Finalize wedding venue', date: 'Dec 05', done: true, tag: 'Venue' },
  { id: 2, title: 'Approve floral mood board', date: 'Dec 07', done: false, tag: 'Decor' },
  { id: 3, title: 'Send save-the-dates', date: 'Dec 09', done: false, tag: 'Guests' },
  { id: 4, title: 'Schedule menu tasting', date: 'Dec 11', done: false, tag: 'Catering' },
  { id: 5, title: 'Confirm music playlist', date: 'Dec 13', done: false, tag: 'Music' }
]
