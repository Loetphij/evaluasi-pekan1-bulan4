export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  description?: string;
}

export const initialProducts: Product[] = [
  {
    id: '1',
    name: 'Wireless Headphones',
    price: 299000,
    image: 'https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full//catalog-image/98/MTA-139921433/loops_loops_bluetooth_headphone_x01_new_original_garansi_resmi_1_tahun_full01_rbkxsh2h.jpg',
    description: 'Headphone nirkabel dengan kualitas suara jernih.',
  },
  {
    id: '2',
    name: 'Smartwatch Sport',
    price: 499000,
    image: 'https://down-id.img.susercontent.com/file/id-11134207-7rbk9-m6m2iye0ogo151',
    description: 'Jam tangan pintar dengan sensor detak jantung.',
  },
  {
    id: '3',
    name: 'Keyboard Mechanical',
    price: 550000,
    image: 'https://pics.runbazaar.com/2mb5RUQcgh5gSzm6IymX-3ow9htZjwXl1QTYsbIEB8Y/t:0.1:ffffff:1:1/g:sm/rs:fit:750:750:1:1/bG9jYWw6Ly8vbWVkaWEvcHJvZHVjdF9pbWcvMjAyMi8wMi8xMS80ODk3MTE1NTU5NjMxL1ExLU4xX0lNR180LmpwZWc',
    description: 'Keyboard mekanik RGB dengan switch biru.',
  },
  {
    id: '4',
    name: 'Gaming Mouse',
    price: 249000,
    image: 'https://gearmag.net/wp-content/uploads/2025/02/01_f15f8cd8-6f1a-48c8-820d-75957862e0f9-1.jpg',
    description: 'Mouse gaming ergonomis dengan DPI tinggi.',
  },
  {
    id: '5',
    name: 'Bluetooth Speaker',
    price: 399000,
    image: 'https://www.jbhifi.com.au/cdn/shop/files/751928-Product-0-I-638525613004212970.jpg?v=1716964991',
    description: 'Speaker portabel dengan suara bass kuat.',
  },
  {
    id: '6',
    name: 'Smartphone Case',
    price: 99000,
    image: 'https://caseonline.b-cdn.net/159128-large_default/silicone-case-nothing-cmf-phone-1-black.jpg',
    description: 'Casing silikon lembut dengan desain minimalis.',
  },
  {
    id: '7',
    name: 'USB Flash Drive 32GB',
    price: 79000,
    image: 'https://pics.runbazaar.com/ahEsR1yrDzeM1QCL3O34lRwbDicf62-DHaQbDxOAZrs/t:0.1:ffffff:1:1/g:sm/rs:fit:750:750:1:1/bG9jYWw6Ly8vbWVkaWEvcHJvZHVjdF9pbWcvMjAyMi8wNC8wNS9SQkk2dzBrZjY1cXpmNjMvNzFwTWdQRGY5ZEwuX0FDX1NYNTIyXy5qcGc',
    description: 'Penyimpanan cepat untuk file penting Anda.',
  },
  {
    id: '8',
    name: 'Wireless Charger',
    price: 199000,
    image: 'https://cdnpro.eraspace.com/media/catalog/product/i/t/it_3_in_1_magnetic_wireless_charger_-_black_7_1.jpg',
    description: 'Charger nirkabel cepat untuk semua perangkat.',
  },
  {
    id: '9',
    name: 'Laptop Stand',
    price: 179000,
    image: 'https://assets.kmart.com.au/transform/74372868-c6fc-4c22-949e-312410707922/43026623-4?io=transform:fit,width:3840,height:3840&quality=90',
    description: 'Stand aluminium ringan dan kuat.',
  },
  {
    id: '10',
    name: 'Portable SSD 1TB',
    price: 1299000,
    image: 'https://sinar-mulia.co.id/wp-content/uploads/2022/09/7323a888fe7a80e85a79328f91d6bf7f-hi.jpg',
    description: 'Penyimpanan cepat dengan desain compact.',
  },
];
