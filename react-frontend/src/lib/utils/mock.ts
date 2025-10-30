import { Product } from '@/lib/types'

export function getMockProducts(): Product[] {
  const now = Date.now()
  const base: Omit<Product, 'P_Id' | 'P_Image' | 'P_Name'> = {
    P_Model: 'Universal',
    Catagory: 'Accessories and Equipments',
    P_Calculation: null,
    P_Year: 2024,
    P_Price: 499,
    P_Quantity: 50,
    Car_Id: null,
  }

  return [
    {
      P_Id: now % 100000,
      P_Image: '/images/241_filters.png',
      P_Name: 'Premium Oil Filter',
      ...base,
      Catagory: 'Oils and Fluids',
      P_Price: 299,
    },
    {
      P_Id: (now + 1) % 100000,
      P_Image: '/images/198_exhaust_system.png',
      P_Name: 'Performance Exhaust',
      ...base,
      Catagory: 'Mechanical Parts',
      P_Price: 12999,
    },
    {
      P_Id: (now + 2) % 100000,
      P_Image: '/images/Filter.png',
      P_Name: 'Air Filter',
      ...base,
      Catagory: 'Oils and Fluids',
      P_Price: 499,
    },
    {
      P_Id: (now + 3) % 100000,
      P_Image: '/images/Wagner-Group_Rotors,Pads,Fluid_022321-1686157797402.png',
      P_Name: 'Brake Kit',
      ...base,
      Catagory: 'Mechanical Parts',
      P_Price: 18999,
    },
  ]
}


