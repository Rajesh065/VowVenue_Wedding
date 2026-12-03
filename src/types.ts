export type Page = 'Overview' | 'My events' | 'Guest list' | 'Vendors' | 'Budget' | 'Schedule' | 'Invitations' | 'Settings'
export type Guest = { id: number; name: string; email: string; group: string; status: 'Confirmed' | 'Pending' | 'Declined' }
export type Vendor = { id: number; name: string; category: string; location: string; price: number; rating: number; booked: boolean; initials: string }
export type Expense = { id: number; title: string; category: string; amount: number; paid: boolean }
export type EventItem = { id: number; name: string; date: string; venue: string; type: string; guests: number; budget: number; accent: string }
