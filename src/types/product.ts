export type ProductCategory = 'coffee' | 'tea' | 'pastries'

export interface Product {
    id: string
    name: string
    price: number
    category: 'coffee' | 'tea' | 'pastries'
    image: string
    bestSeller: boolean
    description: string
    availableQuantity: number
    
}