// User types
export interface Customer {
  id: number
  name: string
  email: string
  phoneNum1?: string
  phoneNum2?: string
  city?: string
  houseNo?: string
}

export interface Seller {
  id: number
  name: string
  email: string
  phone?: string
  city?: string
  license?: string
}

// Product types
export interface Product {
  P_Id: number
  P_Image: string
  P_Name: string
  P_Model: string
  Catagory: string
  P_Calculation: string | null
  P_Year: number
  P_Price: number
  P_Quantity: number
  Car_Id: number | null
}

export interface CartItem extends Product {
  quantity: number
}

// Car types
export interface Car {
  Car_Id: number
  Car_Brand: string
  Car_Name: string
  Car_Type: string
  Car_Consumption: string
  Car_Year: number
}

// Form types
export interface LoginFormData {
  email: string
  password: string
}

export interface SignupFormData {
  name: string
  email: string
  password: string
}

export interface SellerRegisterFormData {
  name: string
  email: string
  password: string
  licenceFile: File | null
}

export interface AddPartFormData {
  pimage: File | null
  pname: string
  pmodel: string
  pcat: string
  pdes: string
  pyear: string
  pprice: string
  pquan: string
  cbrand: string
  cname: string
  ctype: string
  cconsum: string
  cyear: string
}

// API Response types
export interface ApiResponse<T> {
  success: boolean
  data?: T
  message?: string
  error?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
}



